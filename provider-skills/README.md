# RainClash provider skills

Install the three skill directories (not the enclosing ZIP) following [INSTALL.md](INSTALL.md). In Claude Code, use `~/.claude/skills/` for personal installation or `.claude/skills/` for a single workspace. Open a new session if the commands do not appear.

| Skill | Example request |
| --- | --- |
| `rainclash-provider-setup` | “Prepare standard headers for a plain mihomo subscription. No manifest or HWID.” |
| `rainclash-remnawave` | “Prepare a RainClash MIHOMO response rule and a per-tariff manifest for my Remnawave version. Do not modify the panel.” |
| `rainclash-provider-check` | “Check these sanitized headers, subscription body and manifest locally. Do not make network requests to my subscription.” |

## Panel-agnostic subscription

Adapt `rainclash-provider-setup/assets/subscription.yaml` and `response-headers.txt` to a test account. Preserve the previous header values and body, then have the operator apply the proposed patch to the test account. Capture the response after the CDN, sanitize it, use the check skill, and run Compatibility → Check without saving. Import and update a test profile and inspect the title and support link. Restore the previous headers/body to roll back. The example uses a non-working synthetic endpoint; substitute real node settings locally on a test account.

## Remnawave with a per-tariff manifest

Save the current rule order, template, and External Squad headers. Adapt `rainclash-remnawave/assets/response-rule.json` and `tariff-manifest.yaml`, and stage one manifest per tariff on the operator's HTTPS host. Set each squad's manifest header; do not repeat it in the rule. Compare the RainClash preset, a control client, and a test account outside the squad. The control client's body, format and unrelated headers must stay unchanged; it may receive the expected squad header. Import and update in RainClash and inspect the provider name. To roll back, restore the previous rules, template and squad headers, then re-check the responses as each client. Update the test profile after rollback and check whether the old manifest was restored or removed.

## Compatibility and verification

The upstream [RainClash rollout guide](https://rainclash.app/en/docs/providers/rollout) documents Remnawave 3.4.7. No live RainClash/Remnawave version pair has been smoke-tested for this preview. Record exact versions, sanitized evidence and unverified steps for each rollout. Only public docs and synthetic fixtures are bundled; no subscription token, private keys, installers, binaries, or production panel access are needed for the offline workflows.
