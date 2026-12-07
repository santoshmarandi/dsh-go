package io.github.ccch1mneyyy.dsh_app.runtime

import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test

class BuiltinGuestOverlaysTest {
    private val launch = "echo $$ > /tmp/dsh-web.pid; exec /usr/local/bin/dsh web --patch /etc/dsh-app/dsh-web.patch.yml --host 127.0.0.1 --port 3080 --no-open"

    @Test fun chromeCdpAndAgyLinkChainAfterExistingOverlays() {
        val withSearch = SessionSearchGuest.launchArg(launch)!!
        val withAuth = AppAuthGuest.launchArg(withSearch)!!
        val withSpeech = SpeechGuest.launchArg(withAuth)!!
        val withCdp = ChromeCdpGuest.launchArg(withSpeech)!!
        val withAgy = AgyLinkGuest.launchArg(withCdp)!!

        assertTrue(withAgy.contains("--patch /opt/dsh-app/chrome-cdp/chrome-cdp.patch.yml"))
        assertTrue(withAgy.contains("--patch /opt/dsh-app/agy-link/agy-link.patch.yml"))
        assertEquals(1, Regex("chrome-cdp\\.patch\\.yml").findAll(withAgy).count())
        assertEquals(1, Regex("agy-link\\.patch\\.yml").findAll(withAgy).count())
    }

    @Test fun leavesNonLaunchAndSafeProfileAlone() {
        assertNull(ChromeCdpGuest.launchArg("/usr/bin/env"))
        assertNull(ChromeCdpGuest.launchArg("exec /usr/local/bin/dsh web --profile safe --port 1"))
        assertNull(AgyLinkGuest.launchArg("/usr/bin/env"))
        assertNull(AgyLinkGuest.launchArg("exec /usr/local/bin/dsh web --profile safe --port 1"))
    }

    @Test fun patchYamlDeclaresEntriesAndEnvKnobs() {
        assertTrue(ChromeCdpGuest.PATCH_YAML.contains("name: /opt/dsh-app/chrome-cdp/lib/index.js"))
        assertTrue(ChromeCdpGuest.PATCH_YAML.contains("DSH_CDP_ENABLED"))
        assertTrue(AgyLinkGuest.PATCH_YAML.contains("name: /opt/dsh-app/agy-link/dist/index.js"))
        assertTrue(AgyLinkGuest.PATCH_YAML.contains("DSH_AGY_ENABLED"))
        assertTrue(AgyLinkGuest.PATCH_YAML.contains("DSH_AGY_MODE"))
    }
}
