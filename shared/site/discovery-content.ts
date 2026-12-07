import type { ToolLanguage } from './languages.ts'
import type { DiscoveryKey } from './discovery.ts'

type Text = Record<ToolLanguage, string> & { 'zh-CN'?: string }

export const discoverySections = {
  "mihomo": [
    {
      "title": {
        "ru": "Что такое RainClash?",
        "en": "What is RainClash?",
        "zh-CN": "RainClash 是什么？"
      },
      "body": {
        "ru": "RainClash — бесплатный прокси-клиент с открытым кодом на базе mihomo (Clash Meta). Он работает на Android, Windows, macOS и Linux. На простом главном экране — кнопка подключения, текущая страна и остаток подписки. Для обычного подключения не нужно писать YAML, знать правила Clash или разбираться в устройстве ядра.",
        "en": "RainClash is a free, open-source proxy client based on mihomo (Clash Meta) for Android, Windows, macOS and Linux. The simple dashboard shows a connect button, current location and subscription balance. A regular connection needs no YAML editing, Clash rule knowledge or understanding of the core.",
        "zh-CN": "RainClash 是一款免费、开源的代理客户端，基于 mihomo（Clash Meta），支持 Android、Windows、macOS 和 Linux。简洁的主界面显示连接按钮、当前地区和订阅余额。普通连接不需要编辑 YAML、了解 Clash 规则或理解内核。"
      }
    },
    {
      "title": {
        "ru": "Подписка из привычного приложения",
        "en": "Bring the subscription you already use",
        "zh-CN": "继续使用现有订阅"
      },
      "body": {
        "ru": "Добавьте ссылку или файл. Встроенный конвертер распознаёт Clash YAML, Xray JSON, sing-box JSON и списки ссылок на серверы, в том числе Base64. Подписки, которые вы использовали в Happ, v2rayNG, v2rayN, Hiddify, INCY или Clash Verge Rev, можно попробовать напрямую — без отдельного сайта-конвертера.",
        "en": "Add a link or file. The built-in converter recognizes Clash YAML, Xray JSON, sing-box JSON and server-link lists, including Base64. Try the subscription you used in Happ, v2rayNG, v2rayN, Hiddify, INCY or Clash Verge Rev directly, without a separate converter website.",
        "zh-CN": "添加链接或文件。内置转换器可识别 Clash YAML、Xray JSON、sing-box JSON 和服务器链接列表（包括 Base64）。你在 Happ、v2rayNG、v2rayN、Hiddify、INCY 或 Clash Verge Rev 中使用的订阅可以尝试直接导入——无需单独的在线转换器。"
      }
    },
    {
      "title": {
        "ru": "Простое начало, подробная настройка",
        "en": "Start simple, configure more when needed",
        "zh-CN": "简单开始，按需配置"
      },
      "body": {
        "ru": "Выберите сервер и подключитесь. Если понадобится больше контроля, доступны группы прокси, правила маршрутизации, TUN, системный прокси, редактор профилей, привязка сайтов и автомаршрутизация RCX. Панель из виджетов добавляет проверки сервисов, соединения и диагностику.",
        "en": "Choose a server and connect. Proxy groups, routing rules, TUN, system proxy, a profile editor, site lock and RCX auto routing are available when you need more control. A widget dashboard adds service checks, connections and diagnostics.",
        "zh-CN": "选择服务器并连接。需要更多控制时，可以使用代理组、路由规则、TUN、系统代理、配置编辑器、站点锁定和 RCX 自动路由。小组件面板提供服务检查、连接和诊断。"
      }
    },
    {
      "title": {
        "ru": "Это VPN-сервис или приложение?",
        "en": "Is this a VPN service or an application?",
        "zh-CN": "这是 VPN 服务还是应用？"
      },
      "body": {
        "ru": "Это приложение: сервер или подписку вы приносите свои. RainClash не продаёт доступ и не требует своего аккаунта. На Android соединение использует разрешение VPN, на компьютере можно выбрать TUN или системный прокси. Сборки для iOS нет.",
        "en": "This is an application: bring your own server or subscription. RainClash does not sell access or require a RainClash account. Android uses VPN permission; desktops offer TUN or system proxy. There is no iOS build.",
        "zh-CN": "这是应用：服务器或订阅由你自备。RainClash 不销售访问权限，也不要求 RainClash 账号。Android 上连接使用 VPN 权限；桌面端可选择 TUN 或系统代理。没有 iOS 版本。"
      }
    }
  ],
  "xray": [
    {
      "title": {
        "ru": "Какое ядро использует RainClash?",
        "en": "Which core does RainClash use?",
        "zh-CN": "RainClash 使用哪个内核？"
      },
      "body": {
        "ru": "Внутри работает rain-core — поддерживаемое проектом ядро mihomo (Clash Meta) с патчами для совместимости с Xray. Вы получаете правила Clash, группы прокси, DNS и TUN вместе с поддерживаемыми клиентскими возможностями Xray. Полное ядро Xray не встраивается.",
        "en": "RainClash runs rain-core, the project-maintained mihomo (Clash Meta) engine with Xray compatibility patches. It combines Clash rules, proxy groups, DNS and TUN with supported Xray client features. It does not embed the full Xray engine.",
        "zh-CN": "RainClash 运行 rain-core——由项目维护的 mihomo（Clash Meta）内核，带有 Xray 兼容补丁。它把 Clash 规则、代理组、DNS 和 TUN 与受支持的 Xray 客户端能力结合在一起。它不嵌入完整的 Xray 内核。"
      }
    },
    {
      "title": {
        "ru": "VLESS REALITY, Vision и XHTTP",
        "en": "VLESS REALITY, Vision and XHTTP",
        "zh-CN": "VLESS REALITY、Vision 和 XHTTP"
      },
      "body": {
        "ru": "rain-core поддерживает VLESS REALITY и Vision, XHTTP, VLESS Mux.Cool и XUDP, ECH, finalmask и фрагментацию в пределах совместимых параметров. Для REALITY есть проверка ML-DSA-65. Перед подключением проверьте транспорт и параметры вашего сервера по справочнику совместимости.",
        "en": "rain-core supports VLESS REALITY and Vision, XHTTP, VLESS Mux.Cool and XUDP, ECH, finalmask and fragmentation within supported parameter combinations. REALITY includes ML-DSA-65 verification. Check your server transport and options against the compatibility reference before connecting.",
        "zh-CN": "rain-core 支持 VLESS REALITY 和 Vision、XHTTP、VLESS Mux.Cool 和 XUDP、ECH、finalmask，以及在受支持参数组合内的分片。REALITY 包含 ML-DSA-65 校验。连接前，请对照兼容性参考检查服务器的传输和参数。"
      }
    },
    {
      "title": {
        "ru": "Встроенная конвертация Xray JSON",
        "en": "Built-in Xray JSON conversion",
        "zh-CN": "内置 Xray JSON 转换"
      },
      "body": {
        "ru": "RainClash импортирует поддерживаемые поля Xray JSON, sing-box JSON и ссылок vless://, vmess://, trojan:// и ss:// в конфигурацию rain-core. Не нужно вручную переписывать сервер в Clash YAML. Импорт показывает пропуски и потери; произвольные настройки, серверные роли и вся модель маршрутизации Xray не переносятся целиком.",
        "en": "RainClash imports supported fields from Xray JSON, sing-box JSON and vless://, vmess://, trojan:// and ss:// links into rain-core configuration. You do not need to rewrite a server as Clash YAML by hand. Import reports skipped nodes and losses; arbitrary settings, server roles and the entire Xray routing model do not transfer in full.",
        "zh-CN": "RainClash 会把 Xray JSON、sing-box JSON 以及 vless://、vmess://、trojan:// 和 ss:// 链接中的受支持字段导入为 rain-core 配置。无需手动把服务器改写成 Clash YAML。导入会报告跳过的节点和损失；任意设置、服务器角色和完整的 Xray 路由模型不会全部迁移。"
      }
    },
    {
      "title": {
        "ru": "Совместимость, которую можно проверить",
        "en": "Compatibility you can verify",
        "zh-CN": "可验证的兼容性"
      },
      "body": {
        "ru": "Мы проверяем заявления о совместимости с обычными серверами Xray и sing-box и публикуем результаты вместе с ограничениями. Аудит лаборатории обнаружил ошибку импорта AnyTLS: TCP шёл через прокси, а UDP мог уходить напрямую. Ошибка исправлена, как и четыре строки отчёта, проверявшие другой узел. В прогоне от 5 декабря 2026 года прошли 26 рабочих сценариев и 26 отрицательных контролей: если после поломки выбранного узла TCP или UDP продолжают работать, проверка падает. Это короткий обмен через loopback; версии серверов и границы покрытия указаны в отчёте.",
        "en": "We test compatibility claims against stock Xray and sing-box servers and publish the results and limits. Auditing the lab exposed an AnyTLS import bug: TCP used the proxy while UDP could go direct. We fixed it and corrected four report rows that had tested a different node. The December 5, 2026 run passed 26 live cases and 26 blocked-peer controls: if TCP or UDP still works after breaking the selected node, the check fails. These are short loopback exchanges; the report states peer versions and coverage limits.",
        "zh-CN": "我们会用原版 Xray 和 sing-box 服务器验证兼容性声明，并公布结果与限制。实验室审计发现了一个 AnyTLS 导入错误：TCP 走了代理，而 UDP 可能直连。该错误已修复，同时修正了四行测试了其他节点的报告。2026 年 12 月 5 日的运行通过了 26 个实际场景和 26 个负向对照：如果在破坏所选节点后 TCP 或 UDP 仍能工作，检查就失败。这些都是短回环测试；报告会说明对端版本和覆盖范围限制。"
      }
    },
    {
      "title": {
        "ru": "Как обновляется rain-core?",
        "en": "How is rain-core updated?",
        "zh-CN": "rain-core 如何更新？"
      },
      "body": {
        "ru": "rain-core — открытая серия патчей на закреплённой версии mihomo. Когда mihomo выпускает новую версию, проект переносит патчи, собирает ядро и прогоняет тесты; обновление обычно выходит за 1–3 дня. Исходники, профили и история патчей открыты в репозитории Hoxiee/rain-core.",
        "en": "rain-core is an open patch series on a pinned mihomo release. When mihomo publishes a new release, the project rebases the patches, builds the core and runs its tests; the update usually ships within 1–3 days. Sources, profiles and patch history are public in the Hoxiee/rain-core repository.",
        "zh-CN": "rain-core 是在固定 mihomo 版本上的一组开放补丁。mihomo 发布新版本后，项目会迁移补丁、构建内核并运行测试；更新通常在 1–3 天内发布。源码、配置文件和补丁历史在 Hoxiee/rain-core 仓库公开。"
      }
    }
  ],
  "migrate": [
    {
      "title": {
        "ru": "Нужно ли менять подписку?",
        "en": "Do I need a new subscription?",
        "zh-CN": "需要更换订阅吗？"
      },
      "body": {
        "ru": "Часто достаточно прежней ссылки от провайдера. RainClash распознаёт поддерживаемые форматы и конвертирует их внутри приложения. Если сервис выдаёт разные ответы разным клиентам, выберите соответствующий профиль совместимости при импорте. Доступность зависит от формата, возможностей сервера и ограничений провайдера.",
        "en": "Often you can keep the same provider subscription URL. RainClash recognizes supported formats and converts them inside the app. If a service returns different content to different clients, select the matching compatibility preset during import. Availability depends on the format, server features and provider restrictions.",
        "zh-CN": "通常可以继续使用服务商原来的订阅链接。RainClash 能识别受支持的格式并在应用内转换。如果服务商对不同客户端返回不同内容，导入时选择匹配的兼容性预设。可用性取决于格式、服务器能力和服务商限制。"
      }
    },
    {
      "title": {
        "ru": "Ссылка, файл или резервная копия?",
        "en": "A link, a file or a backup?",
        "zh-CN": "链接、文件还是备份？"
      },
      "body": {
        "ru": "Подписка по URL сохраняет связь с источником для обновления серверов. Отдельные ссылки и экспортированный файл подходят для разового переноса; они не заменяют обновляемую подписку. Резервные копии других приложений не равны Xray JSON, sing-box JSON или Clash YAML и не обещают прямого восстановления в RainClash.",
        "en": "A subscription URL keeps the source available for server updates. Individual share links and exported files work for a one-time transfer; they do not replace an updating subscription. Other applications’ backups are not the same as Xray JSON, sing-box JSON or Clash YAML and are not promised to restore directly in RainClash.",
        "zh-CN": "订阅 URL 会保留与来源的连接，便于更新服务器。单独的分享链接和导出的文件适合一次性迁移，不能替代可更新的订阅。其他应用的备份不是 Xray JSON、sing-box JSON 或 Clash YAML，不保证能直接在 RainClash 中恢复。"
      }
    },
    {
      "title": {
        "ru": "Что нужно проверить после перехода?",
        "en": "What should I check after switching?",
        "zh-CN": "迁移后要检查什么？"
      },
      "body": {
        "ru": "Просмотрите отчёт импорта, выберите сервер и проверьте подключение. Правила, DNS, исключения приложений и маршрутизация могут отличаться от прежнего клиента. Сначала отключите его VPN или системный прокси: одновременно работающие клиенты мешают проверить результат.",
        "en": "Review the import report, choose a server and test the connection. Rules, DNS, app exclusions and routing can differ from your previous client. Disconnect its VPN or system proxy first: running clients together makes the result harder to verify.",
        "zh-CN": "查看导入报告，选择服务器并测试连接。规则、DNS、应用排除和路由可能与原客户端不同。先断开原客户端的 VPN 或系统代理：同时运行两个客户端会让结果难以验证。"
      }
    },
    {
      "title": {
        "ru": "А если я использовал ReClash?",
        "en": "What if I used ReClash?",
        "zh-CN": "如果我以前用 ReClash？"
      },
      "body": {
        "ru": "RainClash — нынешнее название проекта. RainClash 0.1.0 получил новую identity приложения. Создайте резервную копию в ReClash, установите RainClash отдельно и восстановите её. Старая установка не обновится в RainClash автоматически.",
        "en": "RainClash is the current project name. RainClash 0.1.0 introduced a new application identity. Create a backup in ReClash, install RainClash separately and restore it. The old installation does not automatically update to RainClash.",
        "zh-CN": "RainClash 是项目现在的名称。RainClash 0.1.0 采用了新的应用标识。先在 ReClash 中创建备份，单独安装 RainClash，然后恢复备份。旧安装不会自动更新为 RainClash。"
      }
    }
  ],
  "from-happ": [
    {
      "title": {
        "ru": "1. Возьмите ссылку или конфигурацию",
        "en": "1. Get your link or configuration",
        "zh-CN": "1. 获取链接或配置"
      },
      "body": {
        "ru": "Скопируйте исходную ссылку подписки из личного кабинета сервиса или поддерживаемую ссылку happ://add/. В RainClash есть обработчик таких ссылок; если кнопка в браузере всё ещё открывает Happ, скопируйте ссылку и добавьте её внутри RainClash.",
        "en": "Copy the original subscription URL from your provider account or a supported happ://add/ link. RainClash can resolve these links; if a browser button still opens Happ, copy the link and add it inside RainClash.",
        "zh-CN": "从服务商用户中心复制原始订阅链接，或使用受支持的 happ://add/ 链接。RainClash 可以处理这类链接；如果浏览器按钮仍然打开 Happ，请复制链接并在 RainClash 内添加。"
      }
    },
    {
      "title": {
        "ru": "2. Добавьте её в RainClash",
        "en": "2. Add it to RainClash",
        "zh-CN": "2. 添加到 RainClash"
      },
      "body": {
        "ru": "Установите RainClash для Android, Windows, macOS или Linux. Откройте «Профили» → добавление профиля и вставьте ссылку либо выберите импорт файла. Конвертация поддерживаемых форматов происходит на устройстве; отдельный внешний конвертер для этого не нужен. Для загрузки подписки приложение обращается к её источнику.",
        "en": "Install RainClash for Android, Windows, macOS or Linux. Open Profiles, add a profile and paste the link, or choose file import. Supported formats are converted on your device, without a separate external converter. The application contacts the subscription source to download it.",
        "zh-CN": "安装 Android、Windows、macOS 或 Linux 版 RainClash。打开「配置」→ 添加配置，粘贴链接或选择文件导入。受支持的格式会在设备上转换，不需要额外的外部转换器。下载订阅时，应用会访问订阅来源。"
      }
    },
    {
      "title": {
        "ru": "3. Проверьте совместимость",
        "en": "3. Check compatibility",
        "zh-CN": "3. 检查兼容性"
      },
      "body": {
        "ru": "При необходимости выберите профиль совместимости Happ. Он меняет запрос к провайдеру; встроенная конвертация обрабатывает поддерживаемый ответ. Произвольные зашифрованные форматы Happ не поддерживаются — запросите обычную ссылку подписки.",
        "en": "Select the Happ compatibility preset if needed. It changes the request sent to your provider; built-in conversion handles supported responses. Arbitrary Happ encrypted formats are not supported: ask for a regular subscription URL.",
        "zh-CN": "如有需要，选择 Happ 兼容性预设。它会改变发送给服务商的请求；内置转换会处理受支持的响应。不支持 Happ 的任意加密格式——请向服务商索取普通订阅链接。"
      }
    },
    {
      "title": {
        "ru": "4. Подключитесь и сравните",
        "en": "4. Connect and compare",
        "zh-CN": "4. 连接并对比"
      },
      "body": {
        "ru": "Прочитайте отчёт импорта: неподдерживаемые узлы и потери параметров требуют внимания. Отключите соединение прежнего клиента, выберите профиль и сервер в RainClash и подключитесь. На Android подтвердите разрешение VPN; для TUN на компьютере установите системного помощника. Проверьте нужные сайты, DNS и маршрутизацию. При проблемах сохраните прежнюю конфигурацию для сравнения.",
        "en": "Read the import report: unsupported nodes and parameter losses need review. Disconnect your previous client, select a profile and server in RainClash and connect. Approve VPN permission on Android; install the system helper for desktop TUN. Check the sites you use, DNS and routing. Keep your previous configuration available for comparison if anything fails.",
        "zh-CN": "查看导入报告：不支持的节点和参数丢失需要留意。断开原客户端的连接，在 RainClash 中选择配置和服务器并连接。在 Android 上确认 VPN 权限；桌面端 TUN 需要安装系统助手。检查常用网站、DNS 和路由。如果出现问题，保留原配置以便对比。"
      }
    }
  ],
  "from-v2rayng": [
    {
      "title": {
        "ru": "1. Возьмите ссылку или конфигурацию",
        "en": "1. Get your link or configuration",
        "zh-CN": "1. 获取链接或配置"
      },
      "body": {
        "ru": "Скопируйте URL подписки, который использовали в v2rayNG. Для одного сервера можно использовать его ссылку vless://, vmess://, trojan:// или ss://. Не подменяйте ссылку на подписку экспортом одного узла, если хотите получать обновления.",
        "en": "Copy the subscription URL you used in v2rayNG. For one server, use its vless://, vmess://, trojan:// or ss:// share link. Keep the subscription URL rather than a single-node export if you want server updates.",
        "zh-CN": "复制你在 v2rayNG 中使用的订阅 URL。单个服务器可以使用它的 vless://、vmess://、trojan:// 或 ss:// 分享链接。如果希望继续接收服务器更新，请保留订阅 URL，不要只导出单个节点。"
      }
    },
    {
      "title": {
        "ru": "2. Добавьте её в RainClash",
        "en": "2. Add it to RainClash",
        "zh-CN": "2. 添加到 RainClash"
      },
      "body": {
        "ru": "Установите RainClash для Android, Windows, macOS или Linux. Откройте «Профили» → добавление профиля и вставьте ссылку либо выберите импорт файла. Конвертация поддерживаемых форматов происходит на устройстве; отдельный внешний конвертер для этого не нужен. Для загрузки подписки приложение обращается к её источнику.",
        "en": "Install RainClash for Android, Windows, macOS or Linux. Open Profiles, add a profile and paste the link, or choose file import. Supported formats are converted on your device, without a separate external converter. The application contacts the subscription source to download it.",
        "zh-CN": "安装 Android、Windows、macOS 或 Linux 版 RainClash。打开「配置」→ 添加配置，粘贴链接或选择文件导入。受支持的格式会在设备上转换，不需要额外的外部转换器。下载订阅时，应用会访问订阅来源。"
      }
    },
    {
      "title": {
        "ru": "3. Проверьте совместимость",
        "en": "3. Check compatibility",
        "zh-CN": "3. 检查兼容性"
      },
      "body": {
        "ru": "При необходимости выберите профиль совместимости v2rayNG. RainClash конвертирует поддерживаемые ссылки и Xray JSON внутри приложения. На Android остановите VPN v2rayNG перед запуском RainClash: одновременно может работать только одна VPN-служба.",
        "en": "Select the v2rayNG compatibility preset if needed. RainClash converts supported share links and Xray JSON inside the app. On Android, stop the v2rayNG VPN before starting RainClash: only one VPN service can run at a time.",
        "zh-CN": "如有需要，选择 v2rayNG 兼容性预设。RainClash 会在应用内转换受支持的分享链接和 Xray JSON。在 Android 上，启动 RainClash 前先停止 v2rayNG 的 VPN：同一时间只能运行一个 VPN 服务。"
      }
    },
    {
      "title": {
        "ru": "4. Подключитесь и сравните",
        "en": "4. Connect and compare",
        "zh-CN": "4. 连接并对比"
      },
      "body": {
        "ru": "Прочитайте отчёт импорта: неподдерживаемые узлы и потери параметров требуют внимания. Отключите соединение прежнего клиента, выберите профиль и сервер в RainClash и подключитесь. На Android подтвердите разрешение VPN; для TUN на компьютере установите системного помощника. Проверьте нужные сайты, DNS и маршрутизацию. При проблемах сохраните прежнюю конфигурацию для сравнения.",
        "en": "Read the import report: unsupported nodes and parameter losses need review. Disconnect your previous client, select a profile and server in RainClash and connect. Approve VPN permission on Android; install the system helper for desktop TUN. Check the sites you use, DNS and routing. Keep your previous configuration available for comparison if anything fails.",
        "zh-CN": "查看导入报告：不支持的节点和参数丢失需要留意。断开原客户端的连接，在 RainClash 中选择配置和服务器并连接。在 Android 上确认 VPN 权限；桌面端 TUN 需要安装系统助手。检查常用网站、DNS 和路由。如果出现问题，保留原配置以便对比。"
      }
    }
  ],
  "from-v2rayn": [
    {
      "title": {
        "ru": "1. Возьмите ссылку или конфигурацию",
        "en": "1. Get your link or configuration",
        "zh-CN": "1. 获取链接或配置"
      },
      "body": {
        "ru": "Возьмите URL подписки из настроек источника в v2rayN либо экспортируйте поддерживаемые ссылки серверов. Если у вас Xray JSON, импортируйте его как файл. RainClash принимает поддерживаемые клиентские поля, а не базу данных v2rayN.",
        "en": "Use the subscription URL from v2rayN’s source settings or export supported server share links. Import an Xray JSON configuration as a file. RainClash accepts supported client fields, rather than the v2rayN database.",
        "zh-CN": "从 v2rayN 的来源设置中取得订阅 URL，或导出受支持的服务器分享链接。如果有 Xray JSON，请作为文件导入。RainClash 接受受支持的客户端字段，而不是 v2rayN 数据库。"
      }
    },
    {
      "title": {
        "ru": "2. Добавьте её в RainClash",
        "en": "2. Add it to RainClash",
        "zh-CN": "2. 添加到 RainClash"
      },
      "body": {
        "ru": "Установите RainClash для Android, Windows, macOS или Linux. Откройте «Профили» → добавление профиля и вставьте ссылку либо выберите импорт файла. Конвертация поддерживаемых форматов происходит на устройстве; отдельный внешний конвертер для этого не нужен. Для загрузки подписки приложение обращается к её источнику.",
        "en": "Install RainClash for Android, Windows, macOS or Linux. Open Profiles, add a profile and paste the link, or choose file import. Supported formats are converted on your device, without a separate external converter. The application contacts the subscription source to download it.",
        "zh-CN": "安装 Android、Windows、macOS 或 Linux 版 RainClash。打开「配置」→ 添加配置，粘贴链接或选择文件导入。受支持的格式会在设备上转换，不需要额外的外部转换器。下载订阅时，应用会访问订阅来源。"
      }
    },
    {
      "title": {
        "ru": "3. Проверьте совместимость",
        "en": "3. Check compatibility",
        "zh-CN": "3. 检查兼容性"
      },
      "body": {
        "ru": "Для VLESS REALITY, Vision и XHTTP сверьте параметры со справочником совместимости. Настройки маршрутизации, DNS и TUN прежнего приложения могут потребовать повторной настройки. Отдельного профиля запроса v2rayN в RainClash нет; сначала используйте обычный импорт.",
        "en": "For VLESS REALITY, Vision and XHTTP, check the parameters against the compatibility reference. Previous routing, DNS and TUN choices may need to be configured again. RainClash has no dedicated v2rayN request preset; start with regular import.",
        "zh-CN": "对于 VLESS REALITY、Vision 和 XHTTP，请对照兼容性参考检查参数。原应用的路由、DNS 和 TUN 设置可能需要重新配置。RainClash 没有专门的 v2rayN 请求预设；请先使用普通导入。"
      }
    },
    {
      "title": {
        "ru": "4. Подключитесь и сравните",
        "en": "4. Connect and compare",
        "zh-CN": "4. 连接并对比"
      },
      "body": {
        "ru": "Прочитайте отчёт импорта: неподдерживаемые узлы и потери параметров требуют внимания. Отключите соединение прежнего клиента, выберите профиль и сервер в RainClash и подключитесь. На Android подтвердите разрешение VPN; для TUN на компьютере установите системного помощника. Проверьте нужные сайты, DNS и маршрутизацию. При проблемах сохраните прежнюю конфигурацию для сравнения.",
        "en": "Read the import report: unsupported nodes and parameter losses need review. Disconnect your previous client, select a profile and server in RainClash and connect. Approve VPN permission on Android; install the system helper for desktop TUN. Check the sites you use, DNS and routing. Keep your previous configuration available for comparison if anything fails.",
        "zh-CN": "查看导入报告：不支持的节点和参数丢失需要留意。断开原客户端的连接，在 RainClash 中选择配置和服务器并连接。在 Android 上确认 VPN 权限；桌面端 TUN 需要安装系统助手。检查常用网站、DNS 和路由。如果出现问题，保留原配置以便对比。"
      }
    }
  ],
  "from-hiddify": [
    {
      "title": {
        "ru": "1. Возьмите ссылку или конфигурацию",
        "en": "1. Get your link or configuration",
        "zh-CN": "1. 获取链接或配置"
      },
      "body": {
        "ru": "Скопируйте исходный URL подписки из личного кабинета провайдера или сохранённого источника. RainClash может распознать список ссылок, Clash YAML и поддерживаемый sing-box JSON, поэтому сначала попробуйте ту же подписку напрямую.",
        "en": "Copy the original subscription URL from your provider account or saved source. RainClash can recognize link lists, Clash YAML and supported sing-box JSON, so try the same subscription directly first.",
        "zh-CN": "从服务商用户中心或保存的来源复制原始订阅 URL。RainClash 可以识别链接列表、Clash YAML 和受支持的 sing-box JSON，所以先直接试用同一份订阅。"
      }
    },
    {
      "title": {
        "ru": "2. Добавьте её в RainClash",
        "en": "2. Add it to RainClash",
        "zh-CN": "2. 添加到 RainClash"
      },
      "body": {
        "ru": "Установите RainClash для Android, Windows, macOS или Linux. Откройте «Профили» → добавление профиля и вставьте ссылку либо выберите импорт файла. Конвертация поддерживаемых форматов происходит на устройстве; отдельный внешний конвертер для этого не нужен. Для загрузки подписки приложение обращается к её источнику.",
        "en": "Install RainClash for Android, Windows, macOS or Linux. Open Profiles, add a profile and paste the link, or choose file import. Supported formats are converted on your device, without a separate external converter. The application contacts the subscription source to download it.",
        "zh-CN": "安装 Android、Windows、macOS 或 Linux 版 RainClash。打开「配置」→ 添加配置，粘贴链接或选择文件导入。受支持的格式会在设备上转换，不需要额外的外部转换器。下载订阅时，应用会访问订阅来源。"
      }
    },
    {
      "title": {
        "ru": "3. Проверьте совместимость",
        "en": "3. Check compatibility",
        "zh-CN": "3. 检查兼容性"
      },
      "body": {
        "ru": "Если нужен sing-box-ответ, попробуйте профиль совместимости sing-box. Он отправляет User-Agent Karing и не является профилем Hiddify. При жёстком ограничении сервиса на Hiddify запросите у провайдера стандартную подписку. Настройки приложения и его резервная копия не переносятся автоматически.",
        "en": "If you need a sing-box response, try the sing-box compatibility preset. It sends a Karing User-Agent and is not a Hiddify preset. If your service restricts access to Hiddify, ask your provider for a standard subscription. App preferences and its backup do not migrate automatically.",
        "zh-CN": "如果需要 sing-box 响应，请尝试 sing-box 兼容性预设。它会发送 Karing User-Agent，并不是 Hiddify 预设。如果服务商严格限制 Hiddify，请向服务商索取标准订阅。应用设置和备份不会自动迁移。"
      }
    },
    {
      "title": {
        "ru": "4. Подключитесь и сравните",
        "en": "4. Connect and compare",
        "zh-CN": "4. 连接并对比"
      },
      "body": {
        "ru": "Прочитайте отчёт импорта: неподдерживаемые узлы и потери параметров требуют внимания. Отключите соединение прежнего клиента, выберите профиль и сервер в RainClash и подключитесь. На Android подтвердите разрешение VPN; для TUN на компьютере установите системного помощника. Проверьте нужные сайты, DNS и маршрутизацию. При проблемах сохраните прежнюю конфигурацию для сравнения.",
        "en": "Read the import report: unsupported nodes and parameter losses need review. Disconnect your previous client, select a profile and server in RainClash and connect. Approve VPN permission on Android; install the system helper for desktop TUN. Check the sites you use, DNS and routing. Keep your previous configuration available for comparison if anything fails.",
        "zh-CN": "查看导入报告：不支持的节点和参数丢失需要留意。断开原客户端的连接，在 RainClash 中选择配置和服务器并连接。在 Android 上确认 VPN 权限；桌面端 TUN 需要安装系统助手。检查常用网站、DNS 和路由。如果出现问题，保留原配置以便对比。"
      }
    }
  ],
  "from-clash": [
    {
      "title": {
        "ru": "1. Возьмите ссылку или конфигурацию",
        "en": "1. Get your link or configuration",
        "zh-CN": "1. 获取链接或配置"
      },
      "body": {
        "ru": "Используйте прежний URL подписки или экспортированный Clash/mihomo YAML. RainClash работает на том же семействе ядра и принимает Clash YAML без конвертации в другой формат. Эта страница подходит и для перехода с Clash Meta for Android и FlClashX.",
        "en": "Use your existing subscription URL or exported Clash/mihomo YAML. RainClash uses the same core family and accepts Clash YAML without converting it to another format. This page also covers moving from Clash Meta for Android and FlClashX.",
        "zh-CN": "使用原来的订阅 URL 或导出的 Clash/mihomo YAML。RainClash 使用同一内核家族，可以直接接受 Clash YAML，无需转换成其他格式。本页也适用于从 Clash Meta for Android 和 FlClashX 迁移。"
      }
    },
    {
      "title": {
        "ru": "2. Добавьте её в RainClash",
        "en": "2. Add it to RainClash",
        "zh-CN": "2. 添加到 RainClash"
      },
      "body": {
        "ru": "Установите RainClash для Android, Windows, macOS или Linux. Откройте «Профили» → добавление профиля и вставьте ссылку либо выберите импорт файла. Конвертация поддерживаемых форматов происходит на устройстве; отдельный внешний конвертер для этого не нужен. Для загрузки подписки приложение обращается к её источнику.",
        "en": "Install RainClash for Android, Windows, macOS or Linux. Open Profiles, add a profile and paste the link, or choose file import. Supported formats are converted on your device, without a separate external converter. The application contacts the subscription source to download it.",
        "zh-CN": "安装 Android、Windows、macOS 或 Linux 版 RainClash。打开「配置」→ 添加配置，粘贴链接或选择文件导入。受支持的格式会在设备上转换，不需要额外的外部转换器。下载订阅时，应用会访问订阅来源。"
      }
    },
    {
      "title": {
        "ru": "3. Проверьте совместимость",
        "en": "3. Check compatibility",
        "zh-CN": "3. 检查兼容性"
      },
      "body": {
        "ru": "Для ответа провайдера доступны профили Clash, Clash Meta и FlClashX. Это профили запроса, а не гарантия переноса всех функций клиента. Проверьте локальные пути к rule-providers и proxy-providers, скрипты, DNS и правила: ресурсы с прежнего устройства могут быть недоступны.",
        "en": "Clash, Clash Meta and FlClashX request presets are available for provider responses. They are request presets, not a promise to transfer every client feature. Review local rule-provider and proxy-provider paths, scripts, DNS and rules: resources on the previous device may be unavailable.",
        "zh-CN": "服务商响应可使用 Clash、Clash Meta 和 FlClashX 请求预设。这些是请求预设，不保证迁移客户端的全部功能。检查本地 rule-providers 和 proxy-providers 路径、脚本、DNS 和规则：旧设备上的资源可能不可用。"
      }
    },
    {
      "title": {
        "ru": "4. Подключитесь и сравните",
        "en": "4. Connect and compare",
        "zh-CN": "4. 连接并对比"
      },
      "body": {
        "ru": "Прочитайте отчёт импорта: неподдерживаемые узлы и потери параметров требуют внимания. Отключите соединение прежнего клиента, выберите профиль и сервер в RainClash и подключитесь. На Android подтвердите разрешение VPN; для TUN на компьютере установите системного помощника. Проверьте нужные сайты, DNS и маршрутизацию. При проблемах сохраните прежнюю конфигурацию для сравнения.",
        "en": "Read the import report: unsupported nodes and parameter losses need review. Disconnect your previous client, select a profile and server in RainClash and connect. Approve VPN permission on Android; install the system helper for desktop TUN. Check the sites you use, DNS and routing. Keep your previous configuration available for comparison if anything fails.",
        "zh-CN": "查看导入报告：不支持的节点和参数丢失需要留意。断开原客户端的连接，在 RainClash 中选择配置和服务器并连接。在 Android 上确认 VPN 权限；桌面端 TUN 需要安装系统助手。检查常用网站、DNS 和路由。如果出现问题，保留原配置以便对比。"
      }
    }
  ],
  "from-incy": [
    {
      "title": {
        "ru": "1. Возьмите ссылку или конфигурацию",
        "en": "1. Get your link or configuration",
        "zh-CN": "1. 获取链接或配置"
      },
      "body": {
        "ru": "Скопируйте исходный URL подписки или поддерживаемую ссылку incy://add/, incy://import/ либо incy://crypt1/. RainClash разбирает эти варианты внутри приложения. Ссылка на импорт удобнее, чем резервная копия настроек другого клиента.",
        "en": "Copy the original subscription URL or a supported incy://add/, incy://import/ or incy://crypt1/ link. RainClash resolves these forms inside the app. An import link is more useful than another client’s settings backup.",
        "zh-CN": "复制原始订阅 URL，或受支持的 incy://add/、incy://import/ 或 incy://crypt1/ 链接。RainClash 会在应用内解析这些形式。导入链接比另一个客户端的设置备份更方便。"
      }
    },
    {
      "title": {
        "ru": "2. Добавьте её в RainClash",
        "en": "2. Add it to RainClash",
        "zh-CN": "2. 添加到 RainClash"
      },
      "body": {
        "ru": "Установите RainClash для Android, Windows, macOS или Linux. Откройте «Профили» → добавление профиля и вставьте ссылку либо выберите импорт файла. Конвертация поддерживаемых форматов происходит на устройстве; отдельный внешний конвертер для этого не нужен. Для загрузки подписки приложение обращается к её источнику.",
        "en": "Install RainClash for Android, Windows, macOS or Linux. Open Profiles, add a profile and paste the link, or choose file import. Supported formats are converted on your device, without a separate external converter. The application contacts the subscription source to download it.",
        "zh-CN": "安装 Android、Windows、macOS 或 Linux 版 RainClash。打开「配置」→ 添加配置，粘贴链接或选择文件导入。受支持的格式会在设备上转换，不需要额外的外部转换器。下载订阅时，应用会访问订阅来源。"
      }
    },
    {
      "title": {
        "ru": "3. Проверьте совместимость",
        "en": "3. Check compatibility",
        "zh-CN": "3. 检查兼容性"
      },
      "body": {
        "ru": "Выберите профиль совместимости INCY, если провайдер ожидает его заголовки. После импорта проверьте список серверов, остаток подписки и отчёт о пропусках. Поддержка crypt1 не означает поддержку любых будущих вариантов шифрования.",
        "en": "Select the INCY compatibility preset if your provider expects its headers. After import, check the server list, subscription balance and skipped-node report. Support for crypt1 does not imply support for every future encryption variant.",
        "zh-CN": "如果服务商需要 INCY 的请求头，请选择 INCY 兼容性预设。导入后检查服务器列表、订阅余额和跳过节点报告。支持 crypt1 并不意味着支持未来的所有加密变体。"
      }
    },
    {
      "title": {
        "ru": "4. Подключитесь и сравните",
        "en": "4. Connect and compare",
        "zh-CN": "4. 连接并对比"
      },
      "body": {
        "ru": "Прочитайте отчёт импорта: неподдерживаемые узлы и потери параметров требуют внимания. Отключите соединение прежнего клиента, выберите профиль и сервер в RainClash и подключитесь. На Android подтвердите разрешение VPN; для TUN на компьютере установите системного помощника. Проверьте нужные сайты, DNS и маршрутизацию. При проблемах сохраните прежнюю конфигурацию для сравнения.",
        "en": "Read the import report: unsupported nodes and parameter losses need review. Disconnect your previous client, select a profile and server in RainClash and connect. Approve VPN permission on Android; install the system helper for desktop TUN. Check the sites you use, DNS and routing. Keep your previous configuration available for comparison if anything fails.",
        "zh-CN": "查看导入报告：不支持的节点和参数丢失需要留意。断开原客户端的连接，在 RainClash 中选择配置和服务器并连接。在 Android 上确认 VPN 权限；桌面端 TUN 需要安装系统助手。检查常用网站、DNS 和路由。如果出现问题，保留原配置以便对比。"
      }
    }
  ]
} as const satisfies Record<DiscoveryKey, ReadonlyArray<{ title: Text, body: Text }>>
