# Response checks

Interpret the evidence using the target release's [request contract](https://rainclash.app/en/docs/providers/request) and [rollout guide](https://rainclash.app/en/docs/providers/rollout). Do not make an HTTP status alone the cause.

| Observed | Confirm | Correction |
| --- | --- | --- |
| Valid mihomo and `rainclash-config` | Manifest schema plus references checked against body; inspector shows expected fields on import and update | No change |
| `200`, valid Base64 instead of expected mihomo | Check actual User-Agent, base URL and first matching rule | Adjust the RainClash-specific rule or preset, not the global fallback |
| Header missing or repeated | Check capture after CDN, then compare origin and rule/squad scope | Set it in one intended scope and preserve it at CDN |
| Manifest cannot be parsed or fails schema | Check the file at the intended test URL, or its local copy | Fix schema violations and recheck served manifest |
| `x-hwid-not-supported`, stub or no usable config | Verify that the test account requires HWID, and that the client preset and profile send authorized device headers | Use the test account's intended HWID setting; do not assume the advisory alone makes a usable body invalid |
| `x-hwid-max-devices-reached` (even with `200`) | Confirm device-limit header and test account quota | Have the operator review the account's device slots; do not rotate device identifiers to bypass the limit |
| Non-success response without a relevant device flag | Compare with an authorized test request and check panel/CDN authorization | Correct credentials, account access, or CDN routing according to observed cause |
| Unintended node reachable from `GLOBAL` | Walk nested groups in the served config and compare with the expected allow-list | Fix the template injection or group definitions and re-fetch |
