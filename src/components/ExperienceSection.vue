<script setup>
import { useI18n } from '../composables/useI18n.js'
const { t } = useI18n()

const experience = [
  {
    company: 'GeniusX Tech',
    location: 'Figueres, Spain',
    periodKey: 'expGeniusXPeriod',
    roleKey: 'expGeniusXRole',
    pointsKey: 'expGeniusXPoints',
  },
  {
    company: 'Grup Eina Digital',
    location: 'Figueres, Spain',
    periodKey: 'expEinaPeriod',
    roleKey: 'expEinaRole',
    pointsKey: 'expEinaPoints',
  },
  {
    company: 'VumaTech',
    location: 'Maribor, Slovenia',
    periodKey: 'expVumaPeriod',
    roleKey: 'expVumaRole',
    pointsKey: 'expVumaPoints',
  },
]
</script>

<template>
  <section id="experience" class="exp-section">
    <div class="section-intro reveal" v-reveal="0">
      <span class="eyebrow">// experience</span>
      <h2 class="section-title">{{ t.expTitle }}</h2>
    </div>

    <div class="exp-list reveal" v-reveal="80">
      <div v-for="(item, i) in experience" :key="i" class="exp-item">
        <div class="exp-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <rect x="2" y="7" width="20" height="14" rx="2"/>
            <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>
            <line x1="12" y1="12" x2="12" y2="12.01"/>
          </svg>
        </div>
        <div class="exp-body">
          <div class="exp-header">
            <p class="exp-company">{{ item.company }}</p>
            <span class="exp-period">{{ t[item.periodKey] }}</span>
          </div>
          <p class="exp-role">
            {{ t[item.roleKey] }}
            <span class="exp-badge">{{ t.expInternship }}</span>
          </p>
          <p class="exp-location">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            {{ item.location }}
          </p>
          <ul class="exp-points">
            <li v-for="(point, j) in t[item.pointsKey]" :key="j">{{ point }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.exp-section {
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
.exp-list {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 14px;
  overflow: hidden;
}
.exp-item {
  display: flex;
  gap: 18px;
  padding: 24px;
  align-items: flex-start;
}
.exp-item + .exp-item {
  border-top: 1px solid var(--line);
}
.exp-icon {
  flex-shrink: 0;
  width: 42px;
  height: 42px;
  border-radius: 10px;
  background: var(--surface-soft);
  border: 1px solid var(--line);
  display: grid;
  place-items: center;
  color: var(--accent);
}
.exp-icon svg { width: 20px; height: 20px; }
.exp-body {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
}
.exp-header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}
.exp-company {
  font-weight: 800;
  font-size: 1rem;
  color: var(--text);
}
.exp-period {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--muted);
  white-space: nowrap;
}
.exp-role {
  font-size: 0.93rem;
  color: var(--muted);
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.exp-badge {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: var(--accent);
  background: color-mix(in srgb, var(--accent) 12%, transparent);
  border: 1px solid color-mix(in srgb, var(--accent) 30%, transparent);
  border-radius: 4px;
  padding: 1px 6px;
}
.exp-location {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.82rem;
  color: var(--muted);
  opacity: 0.7;
}
.exp-location svg { width: 12px; height: 12px; flex-shrink: 0; }
.exp-points {
  margin-top: 8px;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.exp-points li {
  font-size: 0.9rem;
  color: var(--muted);
  padding-left: 14px;
  position: relative;
  line-height: 1.5;
}
.exp-points li::before {
  content: '–';
  position: absolute;
  left: 0;
  color: var(--accent);
}

@media (max-width: 600px) {
  .exp-section { margin-top: 56px; }
  .exp-item { padding: 18px; gap: 14px; }
  .exp-period { font-size: 0.7rem; }
}
</style>
