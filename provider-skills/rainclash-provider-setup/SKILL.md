---
name: rainclash-provider-setup
description: Prepare a RainClash subscription integration, standard response headers, and an optional rainclash-config provider manifest. Use when a subscription operator wants to set up profile branding, support, usage, or client defaults. For Remnawave-specific rules use rainclash-remnawave; for a broken or already served subscription use rainclash-provider-check.
license: GPL-3.0-only
---

# Set up a RainClash provider

1. Use information already supplied. Ask only for missing decisions that change the output: panel and version, RainClash version and client preset, served format, and desired features. Start with supported standard headers and no manifest. Do not enable HWID, restrictions, or enforced settings by default.
2. Use the version-matched [provider docs](https://rainclash.app/en/docs/providers) and [header registry](https://rainclash.app/en/reference). Check [request behavior](https://rainclash.app/en/docs/providers/request) before relying on a client preset or User-Agent. Do not assume a server URL suffix and a preset choose the same response.
3. Produce a minimal header patch and a synthetic response in the requested format. For a first mihomo integration, adapt [the offline example](assets/subscription.yaml) and [its headers](assets/response-headers.txt). The example is parseable but its example.org endpoint is not a connectivity test. Usage and expiry must come from per-account data; do not paste a static quota into a global panel setting.
4. Add an optional `rainclash.yaml` only for requested features; see the [manifest contract](https://rainclash.app/en/docs/providers/manifest) and [schema](https://rainclash.app/schemas/provider-config.schema.json). Host it on the operator's HTTPS static host and reference it via `rainclash-config`. Say which settings are user-overridable and what removing a header or section does for the target version; omitting `rainclash-config` removes the stored manifest on a successful update. Do not guess semantics that are not documented for that version.
5. Return the files or patch, settings the operator still controls, a test-account checklist, and rollback steps. Never write to a production panel. Do not ask for a token or real HWID in chat. Do not label a prepared configuration as verified: run `rainclash-provider-check` on sanitized local captures, then check, import and update a test profile in RainClash.
