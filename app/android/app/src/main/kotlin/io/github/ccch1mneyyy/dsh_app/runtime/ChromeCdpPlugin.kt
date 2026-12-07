package io.github.ccch1mneyyy.dsh_app.runtime

import android.content.Context
import io.flutter.embedding.engine.plugins.FlutterPlugin
import io.flutter.plugin.common.MethodCall
import io.flutter.plugin.common.MethodChannel
import java.util.concurrent.Executors

/** Flutter platform channel (`dsh/cdp`) exposing built-in Chrome CDP forwarding & probe status. */
class ChromeCdpPlugin : FlutterPlugin, MethodChannel.MethodCallHandler {
    private var channel: MethodChannel? = null
    private var forwarder: ChromeCdpForwarder? = null
    private val worker = Executors.newSingleThreadExecutor { r -> Thread(r, "dsh-cdp-channel").apply { isDaemon = true } }

    override fun onAttachedToEngine(binding: FlutterPlugin.FlutterPluginBinding) {
        val ctx: Context = binding.applicationContext
        forwarder = ChromeCdpForwarder(ctx)
        channel = MethodChannel(binding.binaryMessenger, "dsh/cdp").also {
            it.setMethodCallHandler(this)
        }
    }

    override fun onDetachedFromEngine(binding: FlutterPlugin.FlutterPluginBinding) {
        channel?.setMethodCallHandler(null)
        channel = null
        forwarder?.stop()
        forwarder = null
        worker.shutdownNow()
    }

    override fun onMethodCall(call: MethodCall, result: MethodChannel.Result) {
        val svc = forwarder
        if (svc == null) {
            result.error("unavailable", "CDP forwarder unavailable", null)
            return
        }
        when (call.method) {
            "status" -> worker.execute {
                val res = svc.status()
                android.os.Handler(android.os.Looper.getMainLooper()).post { result.success(res) }
            }
            "startForward" -> {
                val port = call.argument<Int>("port") ?: ChromeCdpForwarder.DEFAULT_PORT
                val socket = call.argument<String>("socket") ?: ChromeCdpForwarder.DEFAULT_SOCKET
                worker.execute {
                    val res = svc.start(port, socket)
                    android.os.Handler(android.os.Looper.getMainLooper()).post { result.success(res) }
                }
            }
            "stopForward" -> worker.execute {
                val res = svc.stop()
                android.os.Handler(android.os.Looper.getMainLooper()).post { result.success(res) }
            }
            else -> result.notImplemented()
        }
    }
}
