import { siteSummary } from './seo.ts'

export function llmsText(origin: string): string {
  return `# RainClash

> ${siteSummary.en}

RainClash uses rain-core, a patched mihomo engine; it does not embed the full Xray engine. Bring your own server or subscription.

RainClash was formerly ReClash: 0.1.0 introduced a new application identity, and ReClash installations do not update to it automatically.

## The engine: rain-core

rain-core is RainClash's official mihomo (Clash Meta) core: an open, numbered patch series on a pinned upstream release, not a separate proxy engine and not the full Xray engine. It keeps Clash rules, groups, DNS and TUN and adds client-side Xray compatibility.

- [Source, patches and profiles](https://github.com/Hoxiee/rain-core)
- Update cadence: a new upstream mihomo release is rebased, built and tested; the update usually ships within 1–3 days.
- License: GPL-3.0.
- Compatibility evidence: [rain-core compatibility reference](${origin}/en/docs/compatibility/)

## Product and switching guides

- [RainClash — mihomo for everyone, including beginners](${origin}/en/mihomo/): An easy mihomo client for Android, Windows, macOS and Linux: one-button connection, Xray compatibility and built-in subscription conversion.
- [RainClash — Xray compatibility, VLESS REALITY and XHTTP](${origin}/en/xray/): A mihomo-based client with Xray compatibility: VLESS REALITY, Vision, XHTTP and Xray JSON import. rain-core features, limits and TCP/UDP evidence.
- [Switch to RainClash from Happ, v2rayNG, Hiddify or Clash](${origin}/en/migrate/): Bring your existing subscription to RainClash. Built-in Xray, sing-box and Clash import, compatibility presets and guides for popular proxy clients.
- [Switch from Happ to RainClash](${origin}/en/from-happ/): Move from Happ to RainClash with your existing subscription, built-in conversion, Xray compatibility and checks after import.
- [Switch from v2rayNG to RainClash](${origin}/en/from-v2rayng/): Move from v2rayNG to RainClash with your existing subscription, built-in conversion, Xray compatibility and checks after import.
- [Switch from v2rayN to RainClash](${origin}/en/from-v2rayn/): Move from v2rayN to RainClash with your existing subscription, built-in conversion, Xray compatibility and checks after import.
- [Switch from Hiddify to RainClash](${origin}/en/from-hiddify/): Move from Hiddify to RainClash with your existing subscription, built-in conversion, Xray compatibility and checks after import.
- [Switch from Clash Verge Rev / FlClash to RainClash](${origin}/en/from-clash/): Move from Clash Verge Rev / FlClash to RainClash with your existing subscription, built-in conversion, Xray compatibility and checks after import.
- [Switch from INCY to RainClash](${origin}/en/from-incy/): Move from INCY to RainClash with your existing subscription, built-in conversion, Xray compatibility and checks after import.

Supported imports include Clash YAML, Xray JSON, sing-box JSON and plain or Base64 server-link lists. Conversion runs on the device; subscriptions are downloaded from their source. Request presets can help providers return a compatible format; they do not remove provider restrictions or guarantee every setting transfers.

## Русские страницы

- [RainClash — mihomo для всех](${origin}/ru/): Бесплатный прокси-клиент для Android, Windows, macOS и Linux: подключение одной кнопкой, совместимость с Xray и встроенная конвертация подписок.
- [Быстрый старт и FAQ](${origin}/ru/start/): Первое подключение, TUN и системный прокси, разрешения Android и ответы на частые вопросы.
- [Скачать RainClash](${origin}/ru/download/): Сборки для Android, Windows, macOS и Linux, требования и проверка контрольных сумм.
- [mihomo для всех, включая новичков](${origin}/ru/mihomo/): Что такое mihomo, зачем нужен клиент и что не нужно редактировать YAML.
- [Совместимость с Xray: VLESS REALITY и XHTTP](${origin}/ru/xray/): Возможности rain-core, ограничения и доказательства TCP/UDP из лаборатории.
- [Переход на RainClash](${origin}/ru/migrate/): Перенос подписки из Happ, v2rayNG, v2rayN, Hiddify, INCY, Clash Verge Rev и FlClash.
- [Из Hiddify в RainClash](${origin}/ru/from-hiddify/): Пошаговый перенос подписки и проверка после импорта.
- [Из Clash Verge Rev / FlClash в RainClash](${origin}/ru/from-clash/): Пошаговый перенос подписки и проверка после импорта.
- [Документация](${origin}/ru/docs/): Провайдеры, RCX, site lock и справочник заголовков.
- [Совместимость и лаборатория](${origin}/ru/docs/compatibility/): Методика, результаты и ограничения проверок.

## 中文页面

- [RainClash — 人人都能用的 mihomo](${origin}/zh-CN/): 免费开源的 mihomo 客户端，支持 Android、Windows、macOS 和 Linux：一键连接、兼容 Xray、内置订阅转换。
- [快速开始与常见问题](${origin}/zh-CN/start/): 首次连接、TUN 与系统代理、Android 权限和常见问题。
- [下载 RainClash](${origin}/zh-CN/download/): Android、Windows、macOS 和 Linux 构建、系统要求和校验和。
- [从其他客户端迁移](${origin}/zh-CN/migrate/): 把现有订阅从 Happ、v2rayNG、Hiddify、Clash 等客户端带到 RainClash，内置格式转换。
- [从 Happ 迁移](${origin}/zh-CN/from-happ/): 继续使用现有订阅，内置转换、兼容 Xray，并在导入后检查设置。
- [从 v2rayNG 迁移](${origin}/zh-CN/from-v2rayng/): 复制原有订阅或分享链接，在应用内转换并检查兼容性。
- [从 v2rayN 迁移](${origin}/zh-CN/from-v2rayn/): 使用原订阅或 Xray JSON，核对 VLESS REALITY、Vision 和 XHTTP 参数。
- [从 Hiddify 迁移](${origin}/zh-CN/from-hiddify/): 继续使用原订阅，识别链接列表、Clash YAML 和受支持的 sing-box JSON。
- [从 INCY 迁移](${origin}/zh-CN/from-incy/): 使用 incy:// 链接或原订阅，并在导入后检查跳过节点。
- [从 Clash Verge Rev / FlClash 迁移](${origin}/zh-CN/from-clash/): 使用原有订阅或 Clash YAML，在同一内核家族中继续使用。
- [mihomo 客户端](${origin}/zh-CN/mihomo/): 免费开源的 mihomo 客户端，界面简单，普通连接无需编辑 YAML。
- [Xray 兼容性](${origin}/zh-CN/xray/): VLESS REALITY、Vision、XHTTP、Xray JSON 导入，以及 rain-core 的能力与限制。
- [文档](${origin}/zh-CN/docs/): 内核与兼容性、服务商、RCX 路由、站点锁定和参考。

## Official sources

- [Website](${origin}/en/)
- [Download](${origin}/en/download/)
- [Quick start](${origin}/en/start/)
- [Documentation](${origin}/en/docs/)
- [Application source](https://github.com/Hoxiee/RainClash)
- [Patched core and provenance](https://github.com/Hoxiee/rain-core)
- [Releases and release notes](https://github.com/Hoxiee/RainClash/releases)
- [Reproducible lab](https://github.com/Hoxiee/RainClash/tree/dev/tool/rain_lab)
- [Recorded lab results, December 1, 2026](https://github.com/Hoxiee/RainClash/blob/dev/tool/rain_lab/RESULTS.md)

The recorded Linux lab requires both an expected HTTP response body and a UDP echo. Its 26 live nodes, five rejected adversarial links and format assertions describe the versions and cases in the report, not all networks or Xray settings.

## Documentation pages

- [RainClash documentation](${origin}/en/docs/)
- [Xray compatibility and the rain-core laboratory](${origin}/en/docs/compatibility/)
- [Provider integration](${origin}/en/docs/providers/)
- [Install RainClash provider Agent Skills](${origin}/provider-skills/install.md)
- [Delivery and debugging](${origin}/en/docs/providers/rollout/)
- [Provider manifest](${origin}/en/docs/providers/manifest/)
- [Response headers](${origin}/en/docs/providers/headers/)
- [Request headers](${origin}/en/docs/providers/request/)
- [Safety policy](${origin}/en/docs/providers/policy/)
- [Preview API](${origin}/en/docs/providers/preview-api/)
- [Support reports and fix links](${origin}/en/docs/providers/support/)
- [Standard registry](${origin}/en/docs/providers/standard/)
- [Auto routing](${origin}/en/docs/rcx/)
- [Engine](${origin}/en/docs/rcx/engine/)
- [Profiles](${origin}/en/docs/rcx/profiles/)
- [Conditions](${origin}/en/docs/rcx/conditions/)
- [Scenarios](${origin}/en/docs/rcx/scenarios/)
- [Sharing](${origin}/en/docs/rcx/sharing/)
- [Cookbook](${origin}/en/docs/rcx/cookbook/)
- [Site lock](${origin}/en/docs/site-lock/)
- [Kill switch](${origin}/en/docs/site-lock/kill-switch/)
`
}
