<script setup>
import { useI18n } from '../composables/useI18n.js'
const { t } = useI18n()

const languages = [
  { flag: '🇪🇸', name: 'Español', levelKey: 'langNative' },
  { flag: '🏴󠁥󠁳󠁣󠁴󠁿', name: 'Català', levelKey: 'langNative' },
  { flag: '🇬🇧', name: 'English', levelKey: 'langC1' },
]
</script>

<template>
  <section id="languages" class="lang-section">
    <div class="section-intro reveal" v-reveal="0">
      <span class="eyebrow">// languages</span>
      <h2 class="section-title">{{ t.langTitle }}</h2>
    </div>

    <div class="lang-grid reveal" v-reveal="80">
      <div v-for="lang in languages" :key="lang.name" class="lang-card">
        <span class="lang-flag">{{ lang.flag }}</span>
        <div class="lang-info">
          <p class="lang-name">{{ lang.name }}</p>
          <p class="lang-level">{{ t[lang.levelKey] }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.lang-section {
  margin-top: 80px;
}
.section-intro { margin-bottom: 28px; }
.eyebrow {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--accent);
  margin-bottom: 8px;
}
.section-title {
  font-size: clamp(1.8rem, 3.5vw, 2.8rem);
  font-weight: 800;
  line-height: 1.1;
}
.lang-grid {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
}
.lang-card {
  display: flex;
  align-items: center;
  gap: 14px;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 14px;
  padding: 18px 22px;
  flex: 1;
  min-width: 160px;
}
.lang-flag {
  font-size: 2rem;
  line-height: 1;
  flex-shrink: 0;
}
.lang-name {
  font-weight: 800;
  font-size: 1rem;
  color: var(--text);
}
.lang-level {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: var(--accent);
  background: color-mix(in srgb, var(--accent) 10%, transparent);
  border: 1px solid color-mix(in srgb, var(--accent) 28%, transparent);
  border-radius: 5px;
  padding: 2px 7px;
  display: inline-block;
  margin-top: 4px;
}

@media (max-width: 600px) {
  .lang-section { margin-top: 56px; }
  .lang-card { min-width: 100%; }
}
</style>
