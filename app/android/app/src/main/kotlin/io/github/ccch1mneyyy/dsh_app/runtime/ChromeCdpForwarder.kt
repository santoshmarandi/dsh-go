package io.github.ccch1mneyyy.dsh_app.runtime

import android.content.Context
import android.os.Build
import io.github.ccch1mneyyy.dsh_app.phone.background.AdbKeyStore
import io.github.muntashirakon.adb.AbsAdbConnectionManager
import io.github.muntashirakon.adb.AdbStream
import io.github.muntashirakon.adb.android.AdbMdns
import org.json.JSONArray
import org.json.JSONObject
import java.io.File
import java.io.InputStream
import java.io.OutputStream
import java.net.HttpURLConnection
import java.net.InetAddress
import java.net.ServerSocket
import java.net.Socket
import java.net.URL
import java.security.PrivateKey
import java.security.cert.Certificate
import java.util.concurrent.TimeUnit
import java.util.concurrent.atomic.AtomicBoolean
import kotlin.concurrent.thread

/**
 * In-app Chrome DevTools Protocol (CDP) TCP -> ADB localabstract bridge.
 * Reuses the app's paired Wireless Debugging key store ([AdbKeyStore]) to tunnel
 * `127.0.0.1:9222` to Android Chrome's `localabstract:chrome_devtools_remote`.
 */
class ChromeCdpForwarder(private val context: Context) {
    private val lock = Any()
    private val keys = AdbKeyStore(context)
    private val pairedFlag = File(File(context.filesDir, "phone-adb"), "paired")

    @Volatile private var server: ServerSocket? = null
    @Volatile private var manager: AbsAdbConnectionManager? = null
    @Volatile private var port: Int = DEFAULT_PORT
    @Volatile private var targetSocket: String = DEFAULT_SOCKET
    @Volatile private var lastError: String? = null
    private val running = AtomicBoolean(false)

    fun isAdbPaired(): Boolean = pairedFlag.exists()

    fun start(requestedPort: Int = DEFAULT_PORT, socketName: String = DEFAULT_SOCKET): Map<String, Any?> {
        val cleanPort = if (requestedPort in 1024..65535) requestedPort else DEFAULT_PORT
        val cleanSocket = socketName.trim().ifEmpty { DEFAULT_SOCKET }
        if (!Regex("^[A-Za-z0-9_.:-]+$").matches(cleanSocket)) {
            return mapOf("ok" to false, "error" to "Invalid abstract socket name")
        }

        synchronized(lock) {
            if (running.get() && server != null && port == cleanPort && targetSocket == cleanSocket) {
                return status() + ("ok" to true)
            }
            stopLocked()
        }

        // If an external forwarder (e.g. Termux `adb forward`) already serves CDP on this port, don't conflict.
        val preProbe = probeCdp(cleanPort)
        if (preProbe.reachable) {
            port = cleanPort
            targetSocket = cleanSocket
            lastError = null
            return status() + ("ok" to true) + ("external" to true)
        }

        val tcp5555Open = isLoopbackTcpOpen(DEFAULT_ADB_TCP_PORT)
        if (!isAdbPaired() && !tcp5555Open) {
            val msg = "Wireless Debugging ADB is not paired yet. Pair ADB in Phone Control settings or run adb forward in Termux."
            lastError = msg
            return mapOf("ok" to false, "error" to msg)
        }

        val adb = createManager()
        val connected = connectAdb(adb, allowTcpFallback = tcp5555Open)
        if (!connected) {
            runCatching { adb.disconnect() }
            val msg = if (!isAdbPaired() && tcp5555Open) {
                "Could not authorize local ADB on 127.0.0.1:$DEFAULT_ADB_TCP_PORT. Accept any USB/ADB debugging prompt on screen or pair Wireless Debugging in Phone Control."
            } else {
                "Could not connect to local Wireless Debugging ADB. Ensure Wireless Debugging is enabled."
            }
            lastError = msg
            return mapOf("ok" to false, "error" to msg)
        }

        val srv = try {
            ServerSocket(cleanPort, 16, InetAddress.getByAddress(byteArrayOf(127, 0, 0, 1)))
        } catch (e: Exception) {
            runCatching { adb.disconnect() }
            val msg = "Could not bind 127.0.0.1:$cleanPort (${e.message ?: e.javaClass.simpleName})"
            lastError = msg
            return mapOf("ok" to false, "error" to msg)
        }

        synchronized(lock) {
            manager = adb
            server = srv
            port = cleanPort
            targetSocket = cleanSocket
            lastError = null
            running.set(true)
        }

        thread(name = "dsh-cdp-accept", isDaemon = true) {
            while (running.get() && !srv.isClosed) {
                val client = try {
                    srv.accept()
                } catch (_: Exception) {
                    break
                }
                thread(name = "dsh-cdp-conn", isDaemon = true) {
                    bridgeConnection(client, adb, cleanSocket)
                }
            }
        }

        return status() + ("ok" to true)
    }

    fun stop(): Map<String, Any?> {
        synchronized(lock) { stopLocked() }
        return status() + ("ok" to true)
    }

    fun status(): Map<String, Any?> {
        val probe = probeCdp(port)
        return mapOf(
            "forwarding" to running.get(),
            "port" to port,
            "targetSocket" to targetSocket,
            "adbPaired" to isAdbPaired(),
            "cdpReachable" to probe.reachable,
            "browser" to probe.browser,
            "tabCount" to probe.tabs.size,
            "tabs" to probe.tabs,
            "error" to lastError,
        )
    }

    private fun stopLocked() {
        running.set(false)
        runCatching { server?.close() }
        server = null
        val oldMgr = manager
        manager = null
        if (oldMgr != null) {
            thread(name = "dsh-cdp-disconnect", isDaemon = true) {
                runCatching { oldMgr.disconnect() }
            }
        }
    }

    private fun createManager(): AbsAdbConnectionManager = object : AbsAdbConnectionManager() {
        init {
            setApi(Build.VERSION.SDK_INT)
            setTimeout(8, TimeUnit.SECONDS)
        }
        override fun getPrivateKey(): PrivateKey = keys.privateKey()
        override fun getCertificate(): Certificate = keys.certificate()
        override fun getDeviceName(): String = "dsh-app"
    }

    private fun isLoopbackTcpOpen(tcpPort: Int): Boolean = runCatching {
        Socket().use { s ->
            s.connect(java.net.InetSocketAddress("127.0.0.1", tcpPort), 300)
            true
        }
    }.getOrDefault(false)

    private fun connectAdb(adb: AbsAdbConnectionManager, allowTcpFallback: Boolean = false): Boolean {
        if (isAdbPaired()) {
            val discoveredPort = discoverTlsPort()
            if (discoveredPort != null && runCatching { adb.connect("127.0.0.1", discoveredPort) }.getOrDefault(false)) {
                return true
            }
            if (runCatching { adb.autoConnect(context, TimeUnit.SECONDS.toMillis(6)) }.getOrDefault(false) || adb.isConnected) {
                return true
            }
        }
        if (allowTcpFallback && runCatching { adb.connect("127.0.0.1", DEFAULT_ADB_TCP_PORT) }.getOrDefault(false)) {
            return true
        }
        return adb.isConnected
    }

    private fun discoverTlsPort(): Int? {
        val guard = Object()
        var found: Int? = null
        val active = AtomicBoolean(true)
        val mdns = AdbMdns(context, AdbMdns.SERVICE_TYPE_TLS_CONNECT) { addr, p ->
            if (!active.get() || p !in 1..65535) return@AdbMdns
            if (addr?.isLoopbackAddress == true || addr?.hostAddress == "127.0.0.1") {
                synchronized(guard) {
                    found = p
                    guard.notifyAll()
                }
            }
        }
        return try {
            mdns.start()
            val deadline = System.nanoTime() + TimeUnit.SECONDS.toNanos(3)
            synchronized(guard) {
                while (found == null) {
                    val left = deadline - System.nanoTime()
                    if (left <= 0) break
                    TimeUnit.NANOSECONDS.timedWait(guard, minOf(left, TimeUnit.MILLISECONDS.toNanos(100)))
                }
                found
            }
        } catch (_: Exception) {
            null
        } finally {
            active.set(false)
            runCatching { mdns.stop() }
        }
    }

    private fun bridgeConnection(client: Socket, adb: AbsAdbConnectionManager, socketName: String) {
        var stream: AdbStream? = null
        try {
            stream = adb.openStream("localabstract:$socketName")
            val tcpIn = client.getInputStream()
            val tcpOut = client.getOutputStream()
            val adbIn = stream.openInputStream()
            val adbOut = stream.openOutputStream()

            val t1 = thread(name = "dsh-cdp-up", isDaemon = true) {
                copyLoop(tcpIn, adbOut)
                runCatching { stream.close() }
                runCatching { client.close() }
            }
            copyLoop(adbIn, tcpOut)
            runCatching { client.close() }
            runCatching { stream.close() }
            t1.join(500)
        } catch (e: Exception) {
            lastError = "CDP tunnel error (${e.message ?: e.javaClass.simpleName}). Ensure Chrome is open on device."
            runCatching { stream?.close() }
            runCatching { client.close() }
        }
    }

    private fun copyLoop(input: InputStream, output: OutputStream) {
        val buf = ByteArray(16384)
        try {
            while (true) {
                val n = input.read(buf)
                if (n <= 0) break
                output.write(buf, 0, n)
                output.flush()
            }
        } catch (_: Exception) {
        }
    }

    private data class ProbeResult(val reachable: Boolean, val browser: String?, val tabs: List<Map<String, String>>)

    private fun probeCdp(checkPort: Int): ProbeResult {
        val verJson = httpGetJson("http://127.0.0.1:$checkPort/json/version") ?: return ProbeResult(false, null, emptyList())
        val browser = runCatching { JSONObject(verJson).optString("Browser", "Chrome") }.getOrNull()
        val listJson = httpGetJson("http://127.0.0.1:$checkPort/json/list")
        val tabs = ArrayList<Map<String, String>>()
        if (listJson != null) {
            runCatching {
                val arr = JSONArray(listJson)
                for (i in 0 until minOf(arr.length(), 20)) {
                    val obj = arr.optJSONObject(i) ?: continue
                    if (obj.optString("type") != "page") continue
                    tabs.add(
                        mapOf(
                            "id" to obj.optString("id"),
                            "title" to obj.optString("title"),
                            "url" to obj.optString("url"),
                        ),
                    )
                }
            }
        }
        return ProbeResult(true, browser, tabs)
    }

    private fun httpGetJson(url: String): String? {
        var conn: HttpURLConnection? = null
        return try {
            conn = (URL(url).openConnection() as HttpURLConnection).apply {
                connectTimeout = 700
                readTimeout = 700
                requestMethod = "GET"
            }
            if (conn.responseCode !in 200..299) return null
            conn.inputStream.bufferedReader().use { it.readText() }
        } catch (_: Exception) {
            null
        } finally {
            conn?.disconnect()
        }
    }

    companion object {
        const val DEFAULT_PORT = 9222
        const val DEFAULT_ADB_TCP_PORT = 5555
        const val DEFAULT_SOCKET = "chrome_devtools_remote"
    }
}
