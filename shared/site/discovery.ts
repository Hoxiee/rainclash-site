import type { ToolLanguage } from './languages.ts'

type Text = Record<ToolLanguage, string> & { 'zh-CN'?: string }
export interface DiscoveryPage {
  key: string
  title: Text
  description: Text
  heading: Text
}

export const discoveryPages = [
  {
    "key": "mihomo",
    "title": {
      "ru": "RainClash — mihomo для всех, включая новичков",
      "en": "RainClash — mihomo for everyone, including beginners",
      "zh-CN": "RainClash — 人人都能用的 mihomo，包括新手"
    },
    "description": {
      "ru": "Простой mihomo-клиент для Android, Windows, macOS и Linux: одна кнопка, совместимость с Xray и встроенная конвертация подписок.",
      "en": "An easy mihomo client for Android, Windows, macOS and Linux: one-button connection, Xray compatibility and built-in subscription conversion.",
      "zh-CN": "面向 Android、Windows、macOS 和 Linux 的易用 mihomo 客户端：一键连接、兼容 Xray、内置订阅转换。"
    },
    "heading": {
      "ru": "mihomo для всех. И для вас тоже.",
      "en": "mihomo for everyone. You included.",
      "zh-CN": "mihomo 为每个人。也包括你。"
    }
  },
  {
    "key": "xray",
    "title": {
      "ru": "RainClash — совместимость с Xray, VLESS REALITY и XHTTP",
      "en": "RainClash — Xray compatibility, VLESS REALITY and XHTTP",
      "zh-CN": "RainClash — 兼容 Xray、VLESS REALITY 和 XHTTP"
    },
    "description": {
      "ru": "Xray-совместимый клиент на mihomo: VLESS REALITY, Vision, XHTTP и импорт Xray JSON. Возможности rain-core, ограничения и проверки TCP/UDP.",
      "en": "A mihomo-based client with Xray compatibility: VLESS REALITY, Vision, XHTTP and Xray JSON import. rain-core features, limits and TCP/UDP evidence.",
      "zh-CN": "基于 mihomo 的 Xray 兼容客户端：VLESS REALITY、Vision、XHTTP 和 Xray JSON 导入。rain-core 的能力、限制与 TCP/UDP 验证。"
    },
    "heading": {
      "ru": "Совместимость с Xray. Возможности mihomo.",
      "en": "Xray compatibility. mihomo routing.",
      "zh-CN": "兼容 Xray。mihomo 的路由。"
    }
  },
  {
    "key": "migrate",
    "title": {
      "ru": "Переход на RainClash: Happ, v2rayNG, Hiddify и Clash",
      "en": "Switch to RainClash from Happ, v2rayNG, Hiddify or Clash",
      "zh-CN": "切换到 RainClash：从 Happ、v2rayNG、Hiddify 或 Clash 迁移"
    },
    "description": {
      "ru": "Перенесите свою подписку в RainClash. Встроенный импорт Xray, sing-box и Clash, профили совместимости и инструкции для популярных клиентов.",
      "en": "Bring your existing subscription to RainClash. Built-in Xray, sing-box and Clash import, compatibility presets and guides for popular proxy clients.",
      "zh-CN": "把现有订阅带到 RainClash。内置 Xray、sing-box 和 Clash 导入、兼容性预设，以及常用客户端的迁移说明。"
    },
    "heading": {
      "ru": "Любимая подписка. Новый клиент.",
      "en": "Your subscription. A new client.",
      "zh-CN": "熟悉的订阅。新的客户端。"
    }
  },
  {
    "key": "from-happ",
    "title": {
      "ru": "Как перейти с Happ на RainClash",
      "en": "Switch from Happ to RainClash",
      "zh-CN": "如何从 Happ 迁移到 RainClash"
    },
    "description": {
      "ru": "Переход с Happ на RainClash: ваша подписка, встроенная конвертация, совместимость с Xray и проверка настроек после импорта.",
      "en": "Move from Happ to RainClash with your existing subscription, built-in conversion, Xray compatibility and checks after import.",
      "zh-CN": "从 Happ 迁移到 RainClash：继续使用现有订阅、内置转换、兼容 Xray，并在导入后检查设置。"
    },
    "heading": {
      "ru": "Из Happ — в RainClash.",
      "en": "From Happ to RainClash.",
      "zh-CN": "从 Happ 到 RainClash。"
    }
  },
  {
    "key": "from-v2rayng",
    "title": {
      "ru": "Как перейти с v2rayNG на RainClash",
      "en": "Switch from v2rayNG to RainClash",
      "zh-CN": "如何从 v2rayNG 迁移到 RainClash"
    },
    "description": {
      "ru": "Переход с v2rayNG на RainClash: ваша подписка, встроенная конвертация, совместимость с Xray и проверка настроек после импорта.",
      "en": "Move from v2rayNG to RainClash with your existing subscription, built-in conversion, Xray compatibility and checks after import.",
      "zh-CN": "从 v2rayNG 迁移到 RainClash：继续使用现有订阅、内置转换、兼容 Xray，并在导入后检查设置。"
    },
    "heading": {
      "ru": "Из v2rayNG — в RainClash.",
      "en": "From v2rayNG to RainClash.",
      "zh-CN": "从 v2rayNG 到 RainClash。"
    }
  },
  {
    "key": "from-v2rayn",
    "title": {
      "ru": "Как перейти с v2rayN на RainClash",
      "en": "Switch from v2rayN to RainClash",
      "zh-CN": "如何从 v2rayN 迁移到 RainClash"
    },
    "description": {
      "ru": "Переход с v2rayN на RainClash: ваша подписка, встроенная конвертация, совместимость с Xray и проверка настроек после импорта.",
      "en": "Move from v2rayN to RainClash with your existing subscription, built-in conversion, Xray compatibility and checks after import.",
      "zh-CN": "从 v2rayN 迁移到 RainClash：继续使用现有订阅、内置转换、兼容 Xray，并在导入后检查设置。"
    },
    "heading": {
      "ru": "Из v2rayN — в RainClash.",
      "en": "From v2rayN to RainClash.",
      "zh-CN": "从 v2rayN 到 RainClash。"
    }
  },
  {
    "key": "from-hiddify",
    "title": {
      "ru": "Как перейти с Hiddify на RainClash",
      "en": "Switch from Hiddify to RainClash",
      "zh-CN": "如何从 Hiddify 迁移到 RainClash"
    },
    "description": {
      "ru": "Переход с Hiddify на RainClash: ваша подписка, встроенная конвертация, совместимость с Xray и проверка настроек после импорта.",
      "en": "Move from Hiddify to RainClash with your existing subscription, built-in conversion, Xray compatibility and checks after import.",
      "zh-CN": "从 Hiddify 迁移到 RainClash：继续使用现有订阅、内置转换、兼容 Xray，并在导入后检查设置。"
    },
    "heading": {
      "ru": "Из Hiddify — в RainClash.",
      "en": "From Hiddify to RainClash.",
      "zh-CN": "从 Hiddify 到 RainClash。"
    }
  },
  {
    "key": "from-clash",
    "title": {
      "ru": "Как перейти с Clash Verge Rev / FlClash на RainClash",
      "en": "Switch from Clash Verge Rev / FlClash to RainClash",
      "zh-CN": "如何从 Clash Verge Rev / FlClash 迁移到 RainClash"
    },
    "description": {
      "ru": "Переход с Clash Verge Rev / FlClash на RainClash: ваша подписка, встроенная конвертация, совместимость с Xray и проверка настроек после импорта.",
      "en": "Move from Clash Verge Rev / FlClash to RainClash with your existing subscription, built-in conversion, Xray compatibility and checks after import.",
      "zh-CN": "从 Clash Verge Rev / FlClash 迁移到 RainClash：继续使用现有订阅、内置转换、兼容 Xray，并在导入后检查设置。"
    },
    "heading": {
      "ru": "Из Clash Verge Rev / FlClash — в RainClash.",
      "en": "From Clash Verge Rev / FlClash to RainClash.",
      "zh-CN": "从 Clash Verge Rev / FlClash 到 RainClash。"
    }
  },
  {
    "key": "from-incy",
    "title": {
      "ru": "Как перейти с INCY на RainClash",
      "en": "Switch from INCY to RainClash",
      "zh-CN": "如何从 INCY 迁移到 RainClash"
    },
    "description": {
      "ru": "Переход с INCY на RainClash: ваша подписка, встроенная конвертация, совместимость с Xray и проверка настроек после импорта.",
      "en": "Move from INCY to RainClash with your existing subscription, built-in conversion, Xray compatibility and checks after import.",
      "zh-CN": "从 INCY 迁移到 RainClash：继续使用现有订阅、内置转换、兼容 Xray，并在导入后检查设置。"
    },
    "heading": {
      "ru": "Из INCY — в RainClash.",
      "en": "From INCY to RainClash.",
      "zh-CN": "从 INCY 到 RainClash。"
    }
  }
] as const satisfies readonly DiscoveryPage[]

export type DiscoveryKey = typeof discoveryPages[number]['key']
