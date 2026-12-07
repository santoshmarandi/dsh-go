package io.github.ccch1mneyyy.dsh_app.runtime

import android.content.Context
import java.io.File
import java.io.IOException
import java.nio.file.Files
import java.nio.file.LinkOption

/**
 * Built-in Antigravity (`dsh-agy-link`) plugin for the local engine.
 * Copied from `flutter_assets/assets/engine/agy-link/` into [GUEST_DIR] at every engine start
 * and mounted via `--patch` on normal launches (never in safe mode).
 */
object AgyLinkGuest {
    const val GUEST_DIR = "/opt/dsh-app/agy-link"
    const val PATCH = "$GUEST_DIR/agy-link.patch.yml"
    const val ENTRY = "$GUEST_DIR/dist/index.js"

    private const val ASSET_DIR = "flutter_assets/assets/engine/agy-link"
    private val MODULES = listOf(
        "package.json",
        "dist/index.js",
        "dist/client.js",
        "dist/bridge.mjs",
        "dist/mcp-sanitize.mjs",
        "dist/cli-image.mjs",
        "assets/icon.svg",
        "assets/mermaid.min.js",
        "locale/en.json",
        "locale/zh.json",
        "locale/es.json",
        "locale/pt-BR.json",
    )

    private const val WEB_PATCH_ARG = "--patch /etc/dsh-app/dsh-web.patch.yml"
    private const val DSH_WEB = "/usr/local/bin/dsh web"

    val PATCH_YAML = """# dsh-app: built-in Antigravity (dsh-agy-link). Rewritten on every engine start.
- insert:
    - id: agy-link
      name: $ENTRY
      config:
        enabled: !!js "process.env.DSH_AGY_ENABLED ?? 'true'"
        agyBin: !!js "process.env.DSH_AGY_BIN ?? ''"
        permissionMode: !!js "process.env.DSH_AGY_MODE ?? 'skip'"
        workspaceRoot: !!js "process.env.DSH_AGY_WORKSPACE_ROOT ?? ''"
        defaultModel: !!js "process.env.DSH_AGY_DEFAULT_MODEL ?? ''"
        defaultEffort: !!js "process.env.DSH_AGY_DEFAULT_EFFORT ?? ''"
"""

    fun launchArg(arg: String): String? {
        val web = arg.indexOf("$DSH_WEB ")
        if (web < 0 || arg.indexOf("$DSH_WEB ", web + 1) >= 0 || arg.contains("--profile")) return null
        val patch = arg.indexOf(WEB_PATCH_ARG, web)
        val at = if (patch >= 0 && arg.indexOf(WEB_PATCH_ARG, patch + 1) < 0) patch + WEB_PATCH_ARG.length else web + DSH_WEB.length
        return arg.substring(0, at) + " --patch $PATCH" + arg.substring(at)
    }

    fun file(rootfs: File) = File(rootfs, PATCH.removePrefix("/"))

    fun writeFiles(context: Context, rootfs: File): Boolean {
        val patch = file(rootfs)
        return try {
            val dir = File(rootfs, GUEST_DIR.removePrefix("/"))
            if (Files.isSymbolicLink(dir.toPath()) || (dir.exists() && !dir.isDirectory)) dir.delete()
            if (!dir.isDirectory && !dir.mkdirs()) throw IOException("could not create ${dir.path}")
            for (rel in MODULES) {
                val target = File(dir, rel)
                target.parentFile?.let { parent ->
                    if (!parent.isDirectory && !parent.mkdirs()) throw IOException("could not create ${parent.path}")
                }
                val bytes = context.assets.open("$ASSET_DIR/$rel").use { it.readBytes() }
                writeIfChanged(target, bytes)
            }
            writeIfChanged(patch, PATCH_YAML.toByteArray())
            true
        } catch (_: Exception) {
            patch.delete()
            false
        }
    }

    private fun writeIfChanged(target: File, bytes: ByteArray) {
        if (Files.isRegularFile(target.toPath(), LinkOption.NOFOLLOW_LINKS) && target.readBytes().contentEquals(bytes)) return
        val tmp = File(target.parentFile, ".${target.name}.dsh-app-${System.nanoTime()}.tmp")
        try {
            tmp.writeBytes(bytes)
            tmp.setReadable(true, false)
            if (!tmp.renameTo(target)) throw IOException("could not replace ${target.path}")
        } finally {
            if (tmp.exists()) tmp.delete()
        }
    }
}
