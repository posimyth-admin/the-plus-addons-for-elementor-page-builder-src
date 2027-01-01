# TPAE <-> Angie bridge

In-editor Angie integration for The Plus Addons, modelled on Elementor's official
ACF reference module (`angie/modules/acf-rest-api/`) and the UAE/HFE implementations.
Gives Elementor's built-in Angie AI assistant a curated set of TPAE tools.

## How it works

1. **PHP** (`class-tp-angie-bridge.php`) exposes a curated FREE ability list at
   `POST /tpae/v1/angie/abilities/` and executes any of them via the wildcard
   `POST /tpae/v1/angie/{id}/`. It reuses each ability's existing `execute()` + schema.
2. **JS** (`tpae-angie-mcp-server.js` -> built `tpae-angie-mcp-server.min.js`) fetches
   that list, registers each as a tool on an `McpServer`, and hands it to Angie via
   `AngieMcpSdk.registerLocalServer()`. Tool calls route back to the REST bridge.
3. **Reclassification** (in `class-tp-ability-main.php`): when the built bundle is
   present, free `tpae/` abilities are marked `mcp.type='bridge'` so Angie's *generic*
   discovery skips them and this bridge is their single in-editor source. Pro `tpaep/`
   widgets stay on generic discovery (no curation needed) - so nothing double-lists.

## Master switch

`Tpae_Angie_Bridge::is_built()` (presence of `tpae-angie-mcp-server.min.js`) gates
everything. Bundle present -> reclassify + enqueue. Bundle absent -> completely dormant
(abilities stay `type=tool`, nothing enqueued). This makes the whole feature atomic:
it can never half-activate and leave TPAE invisible to Angie.

## Curation

`$angie_hidden` in the bridge hides 12 free abilities from Angie: the 10 redundant
`elementor-*` mirror verbs + `build-page` + `delete-page-content`.

## Rebuilding the JS bundle

Source of truth is `tpae-angie-mcp-server.js`. It imports `zod/v3` (NOT `zod`) on purpose:
`@modelcontextprotocol/sdk` consumes zod v3 internally, so v3 both matches what the SDK
expects at runtime and avoids bundling a second (v4) copy of zod. The library versions are
pinned in `package.json` and `package-lock.json`. To rebuild, run in this folder:

```
npm ci
npm run build
```

The result is byte-identical to the committed `tpae-angie-mcp-server.min.js`.

The bundle is about 500 KB (about 140 KB gzipped).

## Client config

The bridge localizes its own `window.tpaeAngie = { root, nonce }` via a data-only classic
script (printed synchronously in the footer, before the deferred module), so it does NOT
depend on core's `wpApiSettings` being present in the editor. The JS reads `window.tpaeAngie`
first and falls back to `wpApiSettings` only if present. Routes are slash-free on both sides
(WP strips a trailing slash from the registered key, so a trailing-slash request 404s).
