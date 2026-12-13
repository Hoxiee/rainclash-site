<script setup lang="ts">
import { community } from '~~/shared/site/community'
import { pagePath } from '~~/shared/site/routes'
import { docPath } from '~~/shared/docs/catalogue'
usePageMeta('index')
useApplicationMeta()
const { language, t } = useText()
const clients = [
  ['Happ', 'from-happ'],
  ['v2rayNG', 'from-v2rayng'],
  ['v2rayN', 'from-v2rayn'],
  ['Hiddify', 'from-hiddify'],
  ['INCY', 'from-incy'],
  ['Clash/FlClash', 'from-clash'],
] as const

const route = useRoute()
function openDetails(hash: string) {
  if (hash === '#compare' || hash === '#platforms') {
    const panel = document.getElementById(hash.slice(1))
    if (panel instanceof HTMLDetailsElement) panel.open = true
  }
}
onMounted(() => openDetails(route.hash))
watch(() => route.hash, openDetails)

const manifesto = computed(() => [
  t('Ваша подписка и серверы —', 'Your subscription and servers,', '你的订阅与服务器，'),
  t('в одном приложении.', 'in one app.', '集中在一个应用中。'),
  t('Бесплатно, открыто, без рекламы.', 'Free, open, ad-free.', '免费、开源、无广告。'),
].join(' ').split(' '))
</script>

<template>
<div class="home">
<!-- ============ HERO ============ -->
<section class="hero" aria-labelledby="hero-title">
  <div class="hero-stage">
    <div class="hero-glow" aria-hidden="true"></div>
    <svg class="hero-svg" aria-hidden="true">
      <defs>
        <linearGradient id="ringG" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style="stop-color:var(--brand-2)"/>
          <stop offset=".5" style="stop-color:var(--brand)"/>
          <stop offset="1" style="stop-color:var(--brand-3)"/>
        </linearGradient>
      </defs>
      <circle class="orbit" r="0"/>
      <circle class="ticks" r="0"/>
      <path class="ring" fill="none" stroke="url(#ringG)" stroke-linejoin="round"/>
      <g class="pnodes">
        <g class="pnode"><circle class="halo" r="16"/><circle class="dot" r="6"/><text dy="5">Windows</text></g>
        <g class="pnode"><circle class="halo" r="16"/><circle class="dot" r="6"/><text dy="5">macOS</text></g>
        <g class="pnode"><circle class="halo" r="16"/><circle class="dot" r="6"/><text dy="5">Linux</text></g>
        <g class="pnode"><circle class="halo" r="16"/><circle class="dot" r="6"/><text dy="5">Android</text></g>
      </g>
    </svg>

    <div class="hero-copy">
      <div class="wrap">
        <div class="hero-tags">
          <SiteLink class="tag" to="https://github.com/Hoxiee/RainClash"><span class="pulse" aria-hidden="true"></span>{{ t("В активной разработке", "In active development", "积极开发中") }}</SiteLink>
          <span class="tag">{{ t("Бесплатно и без рекламы", "Free and ad-free", "免费无广告") }}</span>
          <span class="tag">{{ t("Открытый код", "Open source", "开源") }}</span>
          <span class="tag">Windows · macOS · Linux · Android</span>
        </div>
        <h1 class="hero-h1" id="hero-title">
          <span class="sr-only">{{ t("RainClash — Mihomo для всех, совместимость с Xray.", "RainClash — Mihomo for everyone, with Xray compatibility.", "RainClash — 人人都能用的 Mihomo，兼容 Xray。") }}</span>
          <span aria-hidden="true">
            <span class="hl"><span class="t">RainClash</span></span>
            <span class="hl"><span class="slot" :data-words="t('на связи|под рукой', 'in touch|at hand', '保持连接|随手可用')"><span class="slot-in">{{ t("на связи", "in touch", "保持连接") }}</span></span><span class="hero-dot">.</span></span>
          </span>
        </h1>
        <p class="hero-sub">{{ t("Mihomo для всех — даже если вы не знаете, что такое YAML. Добавьте подписку из привычного приложения: RainClash сам конвертирует поддерживаемые форматы. Совместимость с Xray, VLESS REALITY и XHTTP — на Android, Windows, macOS и Linux. Бесплатно, без рекламы и регистрации.", "Mihomo for everyone, even if you have never edited YAML. Bring a subscription from your usual app: RainClash converts supported formats for you. Xray compatibility, VLESS REALITY and XHTTP on Android, Windows, macOS and Linux. Free, ad-free, no registration.", "人人都能用的 Mihomo，无需编辑 YAML。添加常用应用中的订阅，RainClash 自动转换受支持的格式。兼容 Xray、VLESS REALITY 和 XHTTP，支持 Android、Windows、macOS 和 Linux。免费、无广告，无需注册。") }}</p>
        <div class="hero-cta">
          <SiteLink class="btn btn-primary" :to="pagePath(language, 'download')">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19.5h14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            {{ t("Скачать RainClash", "Download RainClash", "下载 RainClash") }}
          </SiteLink>
          <SiteLink class="btn btn-ghost" to="#setup">{{ t("Как подключиться", "How to connect", "如何连接") }}</SiteLink>
        </div>
      </div>
    </div>

    <div class="hero-manifesto">
      <p>
        <template v-for="(word, index) in manifesto" :key="index"><span class="mw">{{ word }}</span>{{ index < manifesto.length - 1 ? ' ' : '' }}</template>
      </p>
    </div>

    <div class="hero-cue" aria-hidden="true"><i></i>{{ t("Листайте", "Scroll", "向下滚动") }}</div>
  </div>
</section>

<nav id="next" class="wrap home-jumps" :aria-label="t('Разделы главной', 'On this page', '本页导航')">
  <SiteLink to="#bring-your-subscription">{{ t("Перенос подписки", "Switch clients", "迁移订阅") }}</SiteLink>
  <SiteLink to="#screens">{{ t("Интерфейс", "Screenshots", "应用界面") }}</SiteLink>
  <SiteLink to="#providers">{{ t("Для провайдеров", "For providers", "面向服务商") }}</SiteLink>
  <SiteLink to="#community">{{ t("Помощь", "Get help", "帮助") }}</SiteLink>
</nav>

<section class="sec" id="setup" aria-labelledby="setup-title">
  <div class="wrap">
    <div class="setup">
      <div>
        <h2 id="setup-title">{{ t("Как подключиться", "Get connected", "如何连接") }}</h2>
        <ol class="steps">
          <li class="step">
            <span class="step-n">1</span>
            <div>
              <h3><SiteLink class="tlink" :to="pagePath(language, 'download')">{{ t("Скачайте RainClash", "Download RainClash", "下载 RainClash") }}</SiteLink></h3>
              <p>Windows · macOS · Linux · Android</p>
            </div>
          </li>
          <li class="step">
            <span class="step-n">2</span>
            <div>
              <h3>{{ t("Добавьте свою подписку", "Add your subscription", "添加你的订阅") }}</h3>
              <p>{{ t("Вставьте ссылку провайдера в приложение или откройте файл конфигурации.", "Paste your provider’s link into the app or open a configuration file.", "在应用中粘贴服务商提供的链接，或打开配置文件。") }}</p>
            </div>
          </li>
          <li class="step">
            <span class="step-n">3</span>
            <div>
              <h3>{{ t("Выберите сервер", "Choose a server", "选择服务器") }}</h3>
              <p>{{ t("Нажмите кнопку подключения. На Android разрешите VPN, для TUN на компьютере установите системный помощник.", "Press Connect. Allow VPN access on Android or install the system helper for desktop TUN.", "点击连接。在 Android 上允许 VPN 权限，桌面端使用 TUN 需安装系统助手。") }}</p>
            </div>
          </li>
        </ol>
      </div>
      <ImportLink
        :title="t('Ссылка для импорта', 'Import link', '导入链接')"
        :text="t('Вставьте ссылку провайдера. Скопируйте результат и откройте его на устройстве с RainClash.', 'Paste your provider’s link. Copy the result and open it on a device with RainClash installed.', '复制生成的链接，在已安装 RainClash 的设备上打开。')"
      />
    </div>

    <section class="migration" id="bring-your-subscription" aria-labelledby="bring-title">
      <div class="migration-copy">
        <h3 id="bring-title">{{ t('Перенос подписки', 'Switching from another app', '从其他客户端迁移') }}</h3>
        <p>{{ t('Попробуйте прежнюю ссылку. Выберите свой клиент, чтобы открыть инструкцию.', 'Try the same subscription link. Choose your current app for step-by-step instructions.', '试试原来的订阅链接。选择当前客户端，查看迁移步骤。') }}</p>
        <SiteLink class="tlink" :to="pagePath(language, 'migrate')">{{ t('Все способы переноса', 'All migration options', '所有迁移方式') }}</SiteLink>
      </div>
      <div class="migration-routes" aria-hidden="true">
        <svg viewBox="0 0 140 144" fill="none">
          <path d="M10 72h42C96 72 77 12 123 12h10M10 72h123M10 72h42c44 0 25 60 71 60h10"/>
          <circle v-for="y in [12, 72, 132]" :key="y" cx="133" :cy="y" r="4"/>
        </svg>
        <BrandMark />
      </div>
      <div class="migration-links">
        <SiteLink v-for="[name, key] in clients" :key="key" :to="pagePath(language, key)">
          {{ name }}
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h14m-6-6 6 6-6 6"/></svg>
        </SiteLink>
      </div>
    </section>
    <details class="home-extra" id="platforms">
      <summary id="plat-title">{{ t("Системные требования и сборки", "System requirements and builds", "系统要求和安装包") }}</summary>
      <ul class="plats" data-group data-items=".plat" data-cpull="0.03">
        <li class="plat" data-mg><h3>Windows</h3><ul><li>{{ t("Windows 10 и новее", "Windows 10 or later", "Windows 10 及更高版本") }}</li><li>{{ t("Установщик и портативная сборка", "Installer and portable build", "安装包和便携版") }}</li><li>{{ t("TUN и системный прокси", "TUN and system proxy", "TUN 和系统代理") }}</li></ul></li>
        <li class="plat" data-mg><h3>macOS</h3><ul><li>{{ t("macOS 12 и новее · Intel и Apple silicon", "macOS 12 or later · Intel and Apple silicon", "macOS 12 及更高版本 · Intel 和 Apple silicon") }}</li><li>{{ t("DMG-образ", "DMG image", "DMG 镜像") }}</li><li>{{ t("TUN через системного помощника", "TUN through a system helper", "通过系统助手使用 TUN") }}</li></ul></li>
        <li class="plat" data-mg><h3>Linux</h3><ul><li>{{ t("AppImage (x86_64), DEB, RPM и pacman", "AppImage (x86_64), DEB, RPM and pacman", "AppImage (x86_64)、DEB、RPM 和 pacman") }}</li><li>{{ t("Для ARM64 доступны DEB, RPM и pacman", "DEB, RPM and pacman packages are available for ARM64", "ARM64 提供 DEB、RPM 和 pacman 包") }}</li><li>{{ t("TUN и системный прокси", "TUN and system proxy", "TUN 和系统代理") }}</li></ul></li>
        <li class="plat" data-mg><h3>Android</h3><ul><li>{{ t("Android с поддержкой текущей сборки Flutter", "Android supported by the current Flutter build", "支持当前 Flutter 构建所支持的 Android 版本") }}</li><li>{{ t("APK по архитектурам", "APKs for each architecture", "按架构提供的 APK") }}</li><li>{{ t("Режим VPN-сервиса", "VPN service mode", "VPN 服务模式") }}</li></ul></li>
      </ul>
      <p class="plats-foot">{{ t("Актуальные файлы всегда на", "Current files are always on the", "最新文件始终在") }} <SiteLink class="tlink" :to="pagePath(language, 'download')">{{ t("странице загрузок", "download page", "下载页面") }}</SiteLink>.</p>
    </details>
  </div>
</section>

<!-- ============ SCREENS ============ -->
<section class="sec" id="screens" aria-labelledby="screens-title">
  <div class="wrap">
    <div class="sec-head">
      <h2 id="screens-title" data-words>{{ t("Интерфейс", "Inside the app", "应用界面") }}</h2>
    </div>
  </div>
  <ScreenSlider data-fade />
</section>

<!-- ============ FEATURES ============ -->
<section class="sec" id="features" aria-labelledby="feat-title">
  <div class="wrap">
    <div class="sec-head">
      <h2 id="feat-title" data-words>{{ t("Возможности", "Features", "功能") }}</h2>
    </div>
    <ul class="feats" data-group data-items=".feat" data-cpull="0.03">
      <li class="feat" data-mg data-reveal>
        <svg class="ico i-auto" viewBox="0 0 64 64" aria-hidden="true">
            <path class="s r1" pathLength="1" d="M12 48C28 48 36 16 52 16"/>
            <path class="b r2" pathLength="1" d="M12 48L12 30Q12 16 26 16L52 16"/>
            <path class="b x" d="M28 28l8 8M36 28l-8 8"/>
            <circle class="f" cx="12" cy="48" r="4"/><circle cx="52" cy="16" r="4" fill="var(--fg)"/>
          </svg>
        <h3>{{ t("Серверы для сайтов", "Per-site routing", "站点路由") }}</h3>
        <p>{{ t("Закрепите сайт за выбранными серверами. Внешний IP по-прежнему зависит от провайдера.", "Pin a site to selected servers. Your provider still controls the exit IP.", "为网站指定服务器。出口 IP 仍由服务商决定。") }}</p>
        <SiteLink class="tlink" :to="docPath(language, 'site-lock')">{{ t("Как это работает", "How it works", "工作原理") }}</SiteLink>
      </li>
      <li class="feat" data-mg data-reveal>
        <svg class="ico i-core" viewBox="0 0 64 64" aria-hidden="true">
            <g class="orb">
              <ellipse class="s draw" pathLength="1" cx="32" cy="32" rx="26" ry="10" transform="rotate(-32 32 32)"/>
              <ellipse class="s draw dim" pathLength="1" cx="32" cy="32" rx="26" ry="10" transform="rotate(32 32 32)" style="--d:.15s"/>
              <circle class="f" cx="54" cy="18.4" r="3"/>
            </g>
            <circle class="f nuc" cx="32" cy="32" r="7"/>
          </svg>
        <h3>{{ t("Доступность сервисов", "Service checks", "服务检测") }}</h3>
        <p>{{ t("Проверьте, открываются ли YouTube, ChatGPT и другие сервисы через выбранный сервер и с какой задержкой.", "Check whether YouTube, ChatGPT and other services load via your server and see their latency.", "检查所选服务器能否访问 YouTube、ChatGPT 等服务并查看延迟。") }}</p>
      </li>
      <li class="feat" data-mg data-reveal>
        <svg class="ico i-prov" viewBox="0 0 64 64" aria-hidden="true">
            <rect class="f fill" x="16" y="30" width="32" height="22" rx="6" opacity=".9"/>
            <rect class="s draw" pathLength="1" x="14" y="28" width="36" height="26" rx="8"/>
            <path class="f drop" d="M32 4C32 4 25 12 25 16.5a7 7 0 0 0 14 0C39 12 32 4 32 4Z"/>
          </svg>
        <h3>{{ t("Трафик и срок", "Traffic and expiry", "流量与有效期") }}</h3>
        <p>{{ t("Остаток и срок подписки видны сразу, а прогноз подскажет, хватит ли трафика до конца периода.", "Remaining data and expiry are in plain sight, and a forecast shows whether the data will last the period.", "剩余流量和有效期一目了然，预测可判断流量能否撑到周期结束。") }}</p>
        <SiteLink class="tlink" to="#providers">{{ t("Пример карточки", "Sample card", "卡片示例") }}</SiteLink>
      </li>
      <li class="feat" data-mg data-reveal>
        <svg class="ico i-meter" viewBox="0 0 64 64" aria-hidden="true">
            <path class="s dim" d="M12 46A21 21 0 1 1 52 46"/>
            <path class="b arc" pathLength="1" d="M12 46A21 21 0 1 1 52 46"/>
            <path class="s" d="M24 56h16"/>
            <circle class="f" cx="32" cy="38" r="3.5"/>
          </svg>
        <h3>{{ t("Два вида панели", "Two dashboard layouts", "两种仪表盘") }}</h3>
        <p>{{ t("Оставьте только кнопку подключения и статус или добавьте виджеты с трафиком, IP и скоростью.", "Keep the connect button and status in view, or add widgets for traffic, IP and speed.", "仅显示连接按钮与状态，或添加流量、IP 和速度小组件。") }}</p>
      </li>
      <li class="feat" data-mg data-reveal>
        <svg class="ico i-scope" viewBox="0 0 64 64" aria-hidden="true">
            <rect class="s draw" pathLength="1" x="8" y="10" width="48" height="38" rx="7"/>
            <path class="s" d="M24 56h16"/>
            <rect class="f all" x="13" y="15" width="38" height="28" rx="4" opacity=".35"/>
            <rect class="s app" x="36" y="30" width="11" height="9" rx="2.5"/>
            <rect class="s app" x="22" y="30" width="11" height="9" rx="2.5"/>
          </svg>
        <h3>{{ t("Доверенные сети", "Trusted networks", "受信任的网络") }}</h3>
        <p>{{ t("В знакомой сети прокси можно автоматически ставить на паузу. В других сетях он включится снова.", "Pause the proxy automatically on trusted networks and resume it when you leave.", "在受信任的网络中自动暂停代理，离开后自动恢复。") }}</p>
      </li>
      <li class="feat" data-mg data-reveal>
        <svg class="ico i-dpi" viewBox="0 0 64 64" aria-hidden="true">
            <path class="s" d="M42 8v17M42 39v17"/>
            <path class="s dim" d="M6 32h52" stroke-dasharray="2 5"/>
            <rect class="f pa" x="8" y="26" width="11" height="12" rx="3"/>
            <rect class="b pb" x="20" y="26" width="11" height="12" rx="3"/>
          </svg>
        <h3>{{ t("Диагностика", "Diagnostics", "诊断") }}</h3>
        <p>{{ t("Следите за соединениями, DNS-запросами и журналом событий в реальном времени.", "Monitor connections, DNS queries and logs in real time.", "实时查看连接、DNS 查询和日志。") }}</p>
        <SiteLink class="tlink" :to="pagePath(language, 'start') + '#faq-trouble'">{{ t("Если не подключается", "Connection troubleshooting", "连接故障排查") }}</SiteLink>
      </li>
    </ul>
    <details class="home-extra" id="compare">
      <summary id="compare-title">{{ t("Сравнить с другими клиентами", "Compare with other clients", "与其他客户端对比") }}</summary>
      <table class="cmp">
        <caption class="sr-only">{{ t("Сравнение RainClash с обычным клиентом по типичным ситуациям", "RainClash compared with a typical client in common situations", "RainClash 与普通客户端在常见场景下的对比") }}</caption>
        <thead>
          <tr>
            <th scope="col">{{ t("Ситуация", "Situation", "场景") }}</th>
            <th scope="col">{{ t("Обычный клиент", "Typical client", "普通客户端") }}</th>
            <th scope="col" class="cmp-us">RainClash</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">{{ t("Сайт пускает только из одной страны", "A site only works from one country", "网站只允许某一个国家访问") }}</th>
            <td :data-label="t('Обычный клиент', 'Typical client', '普通客户端')">{{ t("Следить руками, какой сервер выбран", "Keep an eye on which server is selected", "手动留意当前选了哪个服务器") }}</td>
            <td class="cmp-us" data-label="RainClash">{{ t("Трафик сайта можно закрепить за выбранными серверами", "You can pin the site to selected servers", "可以将网站流量固定到选定的服务器") }}</td>
          </tr>
          <tr>
            <th scope="row">{{ t("Не открывается сайт", "A site will not open", "网站打不开") }}</th>
            <td :data-label="t('Обычный клиент', 'Typical client', '普通客户端')">{{ t("Непонятно, виноват сервер или сайт", "Hard to tell whether the server or the site is at fault", "难以判断是服务器还是网站的问题") }}</td>
            <td class="cmp-us" data-label="RainClash">{{ t("Проверки сервисов показывают, что открывается через текущий маршрут", "Service checks show what opens through the current route", "服务检测显示哪些网站能通过当前线路打开") }}</td>
          </tr>
          <tr>
            <th scope="row">{{ t("Сколько осталось трафика", "Traffic left", "剩余流量") }}</th>
            <td :data-label="t('Обычный клиент', 'Typical client', '普通客户端')">{{ t("Часто только в настройках профиля", "Often buried in profile settings", "常常藏在配置设置里") }}</td>
            <td class="cmp-us" data-label="RainClash">{{ t("Остаток и срок на главном экране, прогноз — хватит ли до конца", "Remaining traffic and expiry on the main screen, and a forecast of whether it will last", "主界面显示剩余流量和有效期，并预测能否撑到周期结束") }}</td>
          </tr>
          <tr>
            <th scope="row">{{ t("Домашний Wi-Fi", "Home Wi-Fi", "家庭 Wi-Fi") }}</th>
            <td :data-label="t('Обычный клиент', 'Typical client', '普通客户端')">{{ t("Выключать и включать руками", "Turn it off and on by hand", "手动关闭和开启") }}</td>
            <td class="cmp-us" data-label="RainClash">{{ t("Пауза в доверенных сетях, включение в остальных", "Pauses on trusted networks, resumes elsewhere", "在受信任的网络中暂停，其他网络自动恢复") }}</td>
          </tr>
          <tr>
            <th scope="row">{{ t("Провайдер", "Provider", "服务商") }}</th>
            <td :data-label="t('Обычный клиент', 'Typical client', '普通客户端')">{{ t("Только список серверов", "Just a server list", "只有服务器列表") }}</td>
            <td class="cmp-us" data-label="RainClash">{{ t("Логотип, объявления, поддержка и настройки, которые вы одобряете", "Logo, announcements, support and settings you approve", "标志、公告、客服，以及经你批准的设置") }}</td>
          </tr>
          <tr>
            <th scope="row">{{ t("Цена", "Price", "价格") }}</th>
            <td :data-label="t('Обычный клиент', 'Typical client', '普通客户端')">{{ t("Бывает реклама или платные функции", "Sometimes ads or paid features", "有时有广告或付费功能") }}</td>
            <td class="cmp-us" data-label="RainClash">{{ t("Бесплатно, открытый код, без рекламы", "Free, open source, ad-free", "免费、开源、无广告") }}</td>
          </tr>
        </tbody>
      </table>
    </details>
  </div>
</section>

<section class="sec" id="about" aria-labelledby="about-title">
  <div class="wrap lineage">
    <div class="lineage-copy">
      <h2 id="about-title">{{ t("Как устроен RainClash", "Inside RainClash", "RainClash 的架构") }}</h2>
      <p class="lede">{{ t("В основе RainClash лежит FlClash. Ядро rain-core добавляет к mihomo поддержку отдельных возможностей Xray, включая VLESS REALITY и XHTTP.", "RainClash builds on FlClash. Its rain-core patches add selected Xray features to mihomo, including VLESS REALITY and XHTTP.", "RainClash 基于 FlClash 开发。rain-core 为 mihomo 增加了部分 Xray 功能，包括 VLESS REALITY 和 XHTTP。") }}</p>
      <p class="muted">{{ t("Встроенный конвертер принимает Clash YAML, Xray JSON, sing-box JSON и списки ссылок. Совместимость зависит от настроек сервера и формата подписки. Пропущенные узлы и параметры видны в отчёте импорта.", "The built-in converter accepts Clash YAML, Xray JSON, sing-box JSON and link lists. Compatibility depends on your server settings and subscription format. The import report lists skipped nodes and settings.", "内置转换器支持 Clash YAML、Xray JSON、sing-box JSON 和链接列表。兼容性取决于服务器设置与订阅格式。导入报告会列出跳过的节点和参数。") }}</p>
      <div class="home-links">
        <SiteLink class="tlink" :to="pagePath(language, 'mihomo')">{{ t('О mihomo', 'About mihomo', '关于 mihomo') }}</SiteLink>
        <SiteLink class="tlink" :to="pagePath(language, 'xray')">{{ t('Совместимость с Xray', 'Xray compatibility', 'Xray 兼容性') }}</SiteLink>
        <SiteLink class="tlink" :to="docPath(language, 'compatibility')">{{ t('Что проверено', 'Tested features', '验证范围') }}</SiteLink>
        <SiteLink class="tlink" to="https://github.com/Hoxiee/rain-core">rain-core GitHub</SiteLink>
        <SiteLink class="tlink" :to="pagePath(language, 'start') + '#faq-flclash'">{{ t("Отличия от FlClash", "Changes from FlClash", "与 FlClash 的区别") }}</SiteLink>
      </div>
    </div>

    <div class="stack">
      <svg class="stack-svg" viewBox="0 0 320 360" aria-hidden="true">
        <defs>
          <linearGradient id="slabGrad" x1="30" y1="94" x2="290" y2="94" gradientUnits="userSpaceOnUse">
            <stop offset="0" style="stop-color:var(--brand-2)"/><stop offset=".5" style="stop-color:var(--brand)"/><stop offset="1" style="stop-color:var(--brand-3)"/>
          </linearGradient>
        </defs>
        <g class="slab slab-0">
          <path class="l" d="M30 262L160 324L160 350L30 288Z"/><path class="r" d="M160 324L290 262L290 288L160 350Z"/>
          <path class="top" d="M160 200L290 262L160 324L30 262Z"/>
          <ellipse cx="160" cy="262" rx="62" ry="29" fill="none" stroke="oklch(1 0 0 / .18)" stroke-dasharray="2 6" stroke-linecap="round" stroke-width="2"/>
        </g>
        <g class="slab slab-1">
          <path class="l" d="M30 178L160 240L160 266L30 204Z"/><path class="r" d="M160 240L290 178L290 204L160 266Z"/>
          <path class="top" d="M160 116L290 178L160 240L30 178Z"/>
          <path d="M112 178L160 155L208 178L160 201Z" fill="none" stroke="oklch(1 0 0 / .22)" stroke-width="2" stroke-linejoin="round"/>
        </g>
        <g class="slab slab-2">
          <path class="l" d="M30 94L160 156L160 182L30 120Z"/><path class="r" d="M160 156L290 94L290 120L160 182Z"/>
          <path class="top" d="M160 32L290 94L160 156L30 94Z"/>
          <ellipse cx="160" cy="94" rx="56" ry="26" fill="none" stroke="var(--on-brand)" stroke-width="6" opacity=".55"/>
          <ellipse cx="160" cy="94" rx="10" ry="5" fill="var(--on-brand)" opacity=".7"/>
        </g>
      </svg>
      <ul class="stack-list" data-group data-items="li" data-cpull="0.05">
        <li data-mg data-layer="2" tabindex="0"><span class="mg-c"><b>RainClash</b><span class="s">{{ t("Маршрутизация RCX, подписки, панель и инструменты", "RCX routing, subscriptions, dashboard and tools", "RCX 路由、订阅、仪表盘和工具") }}</span></span></li>
        <li data-mg data-layer="1" tabindex="0"><span class="mg-c"><b>FlClash</b><span class="s">{{ t("Кроссплатформенная основа на Flutter", "A cross-platform foundation built with Flutter", "基于 Flutter 的跨平台底层") }}</span></span></li>
        <li data-mg data-layer="0" tabindex="0"><span class="mg-c"><b>rain-core</b><span class="s">{{ t("Пропатченный mihomo: совместимость с Xray, правила, группы и DNS", "Patched mihomo: Xray compatibility, rules, groups and DNS", "mihomo 补丁内核：Xray 兼容性、规则、分组与 DNS") }}</span></span></li>
      </ul>
    </div>
  </div>
</section>

<!-- ============ PROVIDERS ============ -->
<section class="sec" id="providers" aria-labelledby="prov-title">
  <div class="wrap prov">
    <div class="prov-copy">
      <h2 id="prov-title">{{ t("Для провайдеров", "For providers", "面向服务商") }}</h2>
      <p class="lede">{{ t("Добавьте в карточку подписки свой логотип, цвет, объявления и кнопку продления. Укажите ссылку на манифест в заголовке rainclash-config.", "Give the subscription card your logo, colors, announcements and renewal button. Link your manifest in the rainclash-config header.", "在订阅卡片中添加你的标志、颜色、公告和续费按钮。在 rainclash-config 头中指定清单链接。") }}</p>
      <div class="row">
        <SiteLink class="btn btn-primary" :to="pagePath(language, 'builder')">{{ t("Собрать манифест", "Build the manifest", "生成清单") }}</SiteLink>
        <SiteLink class="btn btn-ghost" :to="docPath(language, 'providers/manifest')">{{ t("Документация", "Documentation", "文档") }}</SiteLink>
      </div>
      <div class="home-links">
        <SiteLink class="tlink" :to="pagePath(language, 'mock-subs')">{{ t("Мок-подписки", "Mock subscriptions", "模拟订阅") }}</SiteLink>
        <SiteLink class="tlink" :to="pagePath(language, 'reference') + '#provider-skills'">{{ t('Навыки для Claude Code', 'Skills for Claude Code', 'Claude Code 技能') }}</SiteLink>
      </div>
    </div>

    <div class="studio" id="studio" data-fade>
      <span class="ripple" aria-hidden="true"></span>
      <div class="studio-body">
        <div class="studio-top">
          <span class="lbl" id="sw-lbl">{{ t("Цвет превью и сайта", "Preview and site color", "预览和网站颜色") }}</span>
          <div class="swatches" role="group" aria-labelledby="sw-lbl" data-group data-sticky data-items=".sw" data-cpull="0">
            <button class="sw" type="button" data-mg data-hex="B9ACFF" style="--c:#B9ACFF" :aria-label="t('Лавандовый, цвет RainClash', 'Lavender, the RainClash color', '薰衣草色，RainClash 的颜色')"><i></i></button>
            <button class="sw" type="button" data-mg data-hex="7C5CFF" style="--c:#7C5CFF" :aria-label="t('Фиолетовый', 'Purple', '紫色')"><i></i></button>
            <button class="sw" type="button" data-mg data-hex="4D8DFF" style="--c:#4D8DFF" :aria-label="t('Синий', 'Blue', '蓝色')"><i></i></button>
            <button class="sw" type="button" data-mg data-hex="0EA5E9" style="--c:#0EA5E9" :aria-label="t('Небесно-голубой', 'Sky blue', '天蓝色')"><i></i></button>
            <button class="sw" type="button" data-mg data-hex="3EE8FF" style="--c:#3EE8FF" :aria-label="t('Бирюзовый', 'Cyan', '青色')"><i></i></button>
            <button class="sw" type="button" data-mg data-hex="00B8A9" style="--c:#00B8A9" :aria-label="t('Бирюзово-зелёный', 'Teal', '青绿色')"><i></i></button>
            <button class="sw" type="button" data-mg data-hex="2FD08A" style="--c:#2FD08A" :aria-label="t('Зелёный', 'Green', '绿色')"><i></i></button>
            <button class="sw" type="button" data-mg data-hex="C8FF3D" style="--c:#C8FF3D" :aria-label="t('Лаймовый', 'Lime', '酸橙色')"><i></i></button>
            <button class="sw" type="button" data-mg data-hex="FFC53D" style="--c:#FFC53D" :aria-label="t('Жёлтый', 'Yellow', '黄色')"><i></i></button>
            <button class="sw" type="button" data-mg data-hex="FF9F1C" style="--c:#FF9F1C" :aria-label="t('Оранжевый', 'Orange', '橙色')"><i></i></button>
            <button class="sw" type="button" data-mg data-hex="FF6B4A" style="--c:#FF6B4A" :aria-label="t('Коралловый', 'Coral', '珊瑚色')"><i></i></button>
            <button class="sw" type="button" data-mg data-hex="FF4D4D" style="--c:#FF4D4D" :aria-label="t('Красный', 'Red', '红色')"><i></i></button>
            <button class="sw" type="button" data-mg data-hex="FF3D7F" style="--c:#FF3D7F" :aria-label="t('Малиновый', 'Pink', '粉红色')"><i></i></button>
            <button class="sw" type="button" data-mg data-hex="D946EF" style="--c:#D946EF" :aria-label="t('Пурпурный', 'Magenta', '洋红色')"><i></i></button>
            <button class="sw" type="button" data-mg data-hex="9AA0B4" style="--c:#9AA0B4" :aria-label="t('Нейтральный серый', 'Neutral gray', '中性灰')"><i></i></button>
            <label class="sw sw-custom" data-mg :aria-label="t('Свой цвет', 'Custom color', '自定义颜色')"><i></i><input type="color" value="#B9ACFF"></label>
          </div>
          <div class="studio-name">
            <label class="sr-only" for="svc-name">{{ t("Имя сервиса", "Service name", "服务名称") }}</label>
            <input class="input" id="svc-name" type="text" maxlength="32" :placeholder="t('Имя сервиса', 'Service name', '服务名称')" value="RainClash" autocomplete="off">
          </div>
        </div>
        <div class="preview">
          <span class="preview-cap">{{ t("Карточка подписки в клиенте", "Subscription card in the client", "客户端中的订阅卡片") }}</span>
          <div class="subcard">
            <div class="sc-head">
              <span class="sc-logo" aria-hidden="true">R</span>
              <div style="min-width:0"><div class="sc-name">RainClash</div><div class="sc-sub">{{ t("Профиль из ссылки", "Profile from a link", "来自链接的配置") }}</div></div>
            </div>
            <div class="sc-ann"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.5a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13Zm0 3.2v4.1m0 2.4v.1" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>{{ t("Профиль импортирован по ссылке.", "Profile imported from a link.", "配置已通过链接导入。") }}</div>
            <div class="sc-traffic">
              <div class="sc-row"><span>{{ t("Трафик", "Traffic", "流量") }}</span><b>{{ t("62 / 200 ГБ", "62 / 200 GB", "62 / 200 GB") }}</b></div>
              <div class="sc-bar"><i></i></div>
            </div>
            <div class="sc-btn">{{ t("Продлить", "Renew", "续费") }}</div>
          </div>
        </div>
      </div>
      <details class="studio-example">
        <summary>{{ t("Пример ответа и манифеста", "Sample response and manifest", "响应与清单示例") }}</summary>
        <pre class="http" :aria-label="t('Ответ подписки', 'Subscription response', '订阅响应')"><span class="line"><span class="k">HTTP/2 200</span></span><span class="line"><span class="k">subscription-userinfo:</span> <span class="v">upload=0; download=66571993088; total=214748364800</span></span><span class="line"><span class="k">profile-update-interval:</span> <span class="v">12</span></span><span class="line"><span class="rk">rainclash-config:</span> <span class="v">https://example.com/rainclash.yaml</span></span><span class="line"><span class="k"># rainclash.yaml</span></span><span class="line" data-line="name"><span class="rk">provider.name:</span> <span class="v">RainClash</span></span><span class="line" data-line="hex"><span class="v">view.app.color: "#FF7A2F"</span></span><span class="line"><span class="rk">provider.announce.text:</span> <span class="v">{{ t("Профиль импортирован по ссылке.", "Profile imported from a link.", "配置已通过链接导入。") }}</span></span><span class="line"><span class="rk">provider.renew.url:</span> <span class="v">https://example.com/renew</span></span><span class="line"><span class="rk">cards:</span> <span class="v">[ banner, note, actions ]</span></span></pre>
      </details>
      <div class="studio-foot">
        <span>{{ t("Пример оформления. Оттенки в приложении могут отличаться.", "Sample design. Colors may vary in the app.", "示意图。应用中的颜色可能有所不同。") }}</span>
        <button class="linkbtn" type="button" data-reset>{{ t("Вернуть цвет RainClash", "Restore the RainClash color", "恢复 RainClash 颜色") }}</button>
      </div>
    </div>
  </div>
</section>

<section class="sec community" id="community" aria-labelledby="community-title">
  <div class="wrap community-grid">
    <SiteLink class="community-chat" :to="community.chat">
      <h2 id="community-title">{{ t("Нужна помощь?", "Need help?", "需要帮助？") }}</h2>
      <p>{{ t("Задайте вопрос о RainClash в чате сообщества.", "Ask the community about RainClash.", "在社区群聊中咨询 RainClash 相关问题。") }}</p>
      <span>{{ t("Открыть чат в Telegram", "Open Telegram chat", "打开 Telegram 群聊") }}
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 16 16 4M5 4h11v11"/></svg>
      </span>
      <svg class="community-plane" viewBox="0 0 240 240" fill="none" aria-hidden="true">
        <circle cx="120" cy="120" r="90" stroke="currentColor" stroke-dasharray="2 6" stroke-width="2"/>
        <circle cx="120" cy="120" r="114" stroke="currentColor" opacity=".35"/>
        <path d="m43 111 157-59-62 151-23-65Z" fill="currentColor" opacity=".14"/>
        <path d="m43 111 157-59-62 151-23-65Zm72 27 85-86" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/>
      </svg>
    </SiteLink>
    <div class="community-support">
      <h3>{{ t("Поддержать проект", "Support the project", "支持项目") }}</h3>
      <SiteLink :to="community.repository">
        <svg class="support-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.8 5.7 6.3.9-4.6 4.5 1.1 6.3-5.6-3-5.6 3 1.1-6.3L3 9.6l6.2-.9Z"/></svg>
        {{ t("Поставить звезду на GitHub", "Star on GitHub", "在 GitHub 上点星") }}
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 16 16 4M5 4h11v11"/></svg>
      </SiteLink>
      <SiteLink :to="community.donate">
        <svg class="support-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 5.5a5 5 0 0 0-7 0L12 7l-1.5-1.5a5 5 0 0 0-7 7L12 21l8.5-8.5a5 5 0 0 0 0-7Z"/></svg>
        {{ t("Отправить донат через Tribute", "Donate via Tribute", "通过 Tribute 捐赠") }}
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 16 16 4M5 4h11v11"/></svg>
      </SiteLink>
    </div>
  </div>
</section>

</div>
</template>
