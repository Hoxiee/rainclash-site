import { siteSummary } from './seo.ts'

export const portedPages = {
  "docs": {
    "title": {
      "ru": "Документация — RainClash",
      "en": "Documentation — RainClash",
      "zh-CN": "文档 — RainClash"
    },
    "description": {
      "ru": "Документация RainClash: ядро rain-core, совместимость с Xray, проверки на реальных серверах, маршрутизация RCX и интеграция провайдеров.",
      "en": "RainClash documentation: rain-core, Xray compatibility, real-server tests, RCX routing and provider integration.",
      "zh-CN": "RainClash 文档：rain-core、Xray 兼容性、真实服务器测试、RCX 路由与服务商集成。"
    }
  },
  "reference": {
    "title": {
      "ru": "Справочник по заголовкам подписки — RainClash",
      "en": "Subscription header reference — RainClash"
    },
    "description": {
      "ru": "Справочник по заголовкам ответа подписки для RainClash: имя, формат, назначение и пример каждого. Поиск и фильтр по категориям.",
      "en": "Reference for RainClash subscription response headers: name, format, purpose and an example for each. Searchable and filterable by category."
    }
  },
  "mock-subs": {
    "title": {
      "ru": "Мок-подписки — RainClash",
      "en": "Mock subscriptions — RainClash"
    },
    "description": {
      "ru": "Фейковые тестовые подписки для проверки импорта, квоты и оформления в RainClash. Не рабочий доступ.",
      "en": "Fake test subscriptions for checking import, quota and theming in RainClash. Not working access."
    }
  },
  "builder": {
    "title": {
      "ru": "Конструктор манифеста — RainClash",
      "en": "Manifest builder — RainClash"
    },
    "description": {
      "ru": "Соберите rainclash.yaml для своей подписки, проверьте его парсером RainClash и посмотрите на результат в приложении.",
      "en": "Build rainclash.yaml for your subscription, check it with the RainClash parser and see the result in the app."
    }
  },
  "download": {
    "title": {
      "ru": "Скачать RainClash для Android, Windows, macOS и Linux",
      "en": "Download RainClash for Android, Windows, macOS and Linux",
      "zh-CN": "下载 RainClash：Android、Windows、macOS 和 Linux"
    },
    "description": {
      "ru": "Скачайте бесплатный mihomo-клиент RainClash: APK для Android, Windows x64/ARM64, macOS и Linux. Совместимость с Xray и встроенная конвертация подписок.",
      "en": "Download the free RainClash mihomo client: Android APK, Windows x64/ARM64, macOS and Linux. Xray compatibility and built-in subscription conversion.",
      "zh-CN": "适用于 Windows、macOS、Linux 和 Android 的 RainClash 构建：最新发行版文件的实时列表、SHA256 校验，以及从源码构建。"
    }
  },
  "index": {
    "title": {
      "ru": "RainClash — mihomo для всех, совместимость с Xray",
      "en": "RainClash — mihomo for everyone, Xray compatibility",
      "zh-CN": "RainClash — 人人都能用的 mihomo，兼容 Xray"
    },
    "description": siteSummary
  },
  "start": {
    "title": {
      "ru": "Быстрый старт и FAQ — RainClash",
      "en": "Quick start and FAQ — RainClash",
      "zh-CN": "快速开始与常见问题 — RainClash"
    },
    "description": {
      "ru": "Как запустить RainClash за четыре шага, выбрать узел, настроить TUN или системный прокси и проверить соединение.",
      "en": "Start RainClash in four steps, choose a node, set up TUN or the system proxy and troubleshoot connections.",
      "zh-CN": "四步启动 RainClash，选择节点，设置 TUN 或系统代理，并排查连接问题。"
    }
  }
} as const
