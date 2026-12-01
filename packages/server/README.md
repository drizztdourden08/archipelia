# Server

The headless lobby server. It reads these environment variables.

## ARCHIPELIA_ENGINE_DIR

Points at an engine managed outside the app. The server uses it instead of an installed engine.

## ARCHIPELIA_OFFLINE

Set to `1` and the server makes no outbound network request.

The client registry comes from its cache, then from the copy bundled with the app. The engine feed, the catalog and the public address lookup are skipped. Use `ARCHIPELIA_ENGINE_DIR` or the installed engine. The Sigstore trusted root must already be cached.

Host tools are never downloaded. A verified cached copy is used, or an archive from `ARCHIPELIA_HOST_TOOLS_DIR`. With neither, the start fails with `The host tool <id> <version> could not be prepared: offline and not cached (set ARCHIPELIA_HOST_TOOLS_DIR)`.

## ARCHIPELIA_HOST_TOOLS_DIR

A folder holding host tool archives, named like the last part of the asset url. The server checks size and SHA-256 exactly as it does for a download, then unpacks the archive as usual. It is read before any download, online or offline, so a host can pre-seed tools when a mirror is down.
