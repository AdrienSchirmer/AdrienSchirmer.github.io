<script setup>
import { useI18n } from '../composables/useI18n.js'
const { t } = useI18n()

const stats = [
  { number: '2+', key: 'statExp' },
  { number: '5+', key: 'statProjects' },
  { number: '10+', key: 'statUsers' },
]
</script>

<template>
  <section class="stats reveal" aria-label="Key numbers" v-reveal="210">
    <article v-for="stat in stats" :key="stat.key" class="stat-item">
      <h2 class="stat-number">{{ stat.number }}</h2>
      <p class="stat-label">{{ t[stat.key] }}</p>
    </article>
  </section>
</template>

<style scoped>
.stats {
  margin-top: 20px;
  padding: 8px 0 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 30px;
}
.stat-item {
  display: flex;
  align-items: baseline;
  gap: 16px;
}
.stat-number {
  font-size: clamp(2.6rem, 4.2vw, 3.85rem);
  line-height: 1;
  color: var(--accent);
}
.stat-label {
  margin-top: 4px;
  font-size: clamp(1.1rem, 1.8vw, 1.75rem);
  color: var(--muted);
  max-width: 22ch;
}

@media (max-width: 1060px) {
  .stats { grid-template-columns: 1fr; gap: 14px; }
  .stat-item { gap: 12px; }
}
@media (max-width: 760px) {
  .stat-number { font-size: clamp(2.2rem, 8.5vw, 3rem); }
  .stat-label { font-size: 1rem; }
}
</style>
