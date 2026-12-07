<script setup lang="ts">
import { discoverySections } from '~~/shared/site/discovery-content'
import { discoveryPages, type DiscoveryKey } from '~~/shared/site/discovery'
import { pagePath } from '~~/shared/site/routes'
import { docPath } from '~~/shared/docs/catalogue'
const props = defineProps<{ page: DiscoveryKey }>()
const { language, t } = useText()
type Locale = 'ru' | 'en' | 'zh-CN'
const locale = computed<Locale>(() =>
  language.value === 'ru' ? 'ru' : language.value === 'zh-CN' ? 'zh-CN' : 'en'
)
const text = (value: Record<string, string | undefined>) =>
  value[locale.value] ?? value.en ?? ''
const content = computed(() => discoveryPages.find(item => item.key === props.page)!)
usePageMeta(props.page, content.value)
const migrations = discoveryPages.filter(item => item.key.startsWith('from-'))
</script>

<template>
  <div class="discovery">
    <PageHero :title="text(content.heading)" :lede="text(content.description)">
      <template #eyebrow>RainClash · Android · Windows · macOS · Linux</template>
      <div class="hero-cta">
        <SiteLink class="btn btn-primary" :to="pagePath(language, 'download')">{{ t('Скачать RainClash', 'Download RainClash', '下载 RainClash') }}</SiteLink>
        <SiteLink class="btn btn-ghost" :to="pagePath(language, 'start')">{{ t('Начать подключение', 'Get connected', '开始连接') }}</SiteLink>
      </div>
    </PageHero>
    <section v-for="(section, index) in discoverySections[page]" :id="`section-${index + 1}`" :key="index" class="sub-sec">
      <div class="wrap two">
        <div class="sec-head"><h2>{{ text(section.title) }}</h2></div>
        <p class="discovery-copy">{{ text(section.body) }}</p>
      </div>
    </section>
    <section class="sub-sec" aria-labelledby="switch-title">
      <div class="wrap">
        <div class="sec-head">
          <h2 id="switch-title">{{ t('Перенос из вашего клиента', 'Switch from your client', '从你的客户端迁移') }}</h2>
          <p class="lede">{{ t('Выберите приложение, в котором уже используете подписку.', 'Choose the application where you already use your subscription.', '选择你已经在使用订阅的应用。') }}</p>
        </div>
        <ul class="discovery-links">
          <li v-for="item in migrations" :key="item.key">
            <SiteLink :to="pagePath(language, item.key)" :aria-current="item.key === page ? 'page' : undefined">{{ text(item.title) }}</SiteLink>
          </li>
        </ul>
      </div>
    </section>
    <section class="sub-sec">
      <div class="wrap two">
        <div class="sec-head"><h2>{{ t('Дальше — по делу', 'Explore the details', '继续了解') }}</h2></div>
        <ul class="discovery-links">
          <li><SiteLink :to="pagePath(language, 'mihomo')">{{ t('mihomo для новичков и опытных пользователей', 'mihomo for beginners and experienced users', '适合新手和进阶用户的 mihomo') }}</SiteLink></li>
          <li><SiteLink :to="pagePath(language, 'xray')">{{ t('Совместимость с Xray и встроенный импорт', 'Xray compatibility and built-in import', 'Xray 兼容性与内置导入') }}</SiteLink></li>
          <li><SiteLink :to="pagePath(language, 'migrate')">{{ t('Как перенести подписку', 'How to move your subscription', '如何迁移订阅') }}</SiteLink></li>
          <li><SiteLink :to="docPath(language, 'compatibility')">{{ t('Таблица совместимости и ограничения', 'Compatibility matrix and limits', '兼容性矩阵与限制') }}</SiteLink></li>
          <li><SiteLink to="https://github.com/Hoxiee/rain-core">{{ t('Исходники и патчи rain-core', 'rain-core sources and patches', 'rain-core 源码与补丁') }}</SiteLink></li>
          <li><SiteLink to="https://github.com/Hoxiee/RainClash/blob/dev/tool/rain_lab/RESULTS.md">{{ t('Результаты лаборатории rain-core', 'rain-core laboratory results', 'rain-core 实验室结果') }}</SiteLink></li>
          <li><SiteLink :to="pagePath(language, 'start') + '#faq-trouble'">{{ t('Если не подключается', 'Connection troubleshooting', '连接问题排查') }}</SiteLink></li>
        </ul>
      </div>
    </section>
  </div>
</template>

<style scoped>
.discovery-copy { max-width: 65ch; color: var(--fg-2); font-size: 1.1rem; line-height: 1.8; overflow-wrap: anywhere; }
.discovery-links { display: grid; gap: 16px; margin: 0; padding-left: 20px; }
.discovery-links a { color: var(--brand-2); text-underline-offset: 4px; overflow-wrap: anywhere; }
.discovery-links a:hover, .discovery-links a[aria-current] { text-decoration: underline; }
</style>
