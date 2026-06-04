<script setup>
import { useI18n } from '../composables/useI18n.js'
const { t } = useI18n()

const education = [
  {
    institution: 'Institut Cendrassos',
    degreeKey: 'eduDegree1',
    period: 'Sept. 2024 – May. 2026',
    grade: '9,241',
  },
  {
    institution: 'Institut Cendrassos',
    degreeKey: 'eduDegree2',
    period: 'Sept. 2022 – May. 2024',
    grade: '7,98',
  },
]
</script>

<template>
  <section id="education" class="edu-section">
    <div class="section-intro reveal" v-reveal="0">
      <span class="eyebrow">// education</span>
      <h2 class="section-title">{{ t.eduTitle }}</h2>
    </div>

    <div class="edu-list reveal" v-reveal="80">
      <div v-for="(item, i) in education" :key="i" class="edu-item">
        <div class="edu-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
            <path d="M6 12v5c3.33 1.67 8.67 1.67 12 0v-5"/>
          </svg>
        </div>
        <div class="edu-body">
          <p class="edu-institution">{{ item.institution }}</p>
          <p class="edu-degree">{{ t[item.degreeKey] }}</p>
          <p class="edu-period">{{ item.period }}</p>
          <p class="edu-grade"><span class="edu-grade-label">{{ t.eduGrade }}</span> {{ item.grade }} <span class="edu-grade-max">/ 10</span></p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.edu-section {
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
.edu-list {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 14px;
  overflow: hidden;
}
.edu-item {
  display: flex;
  gap: 18px;
  padding: 24px;
  align-items: flex-start;
}
.edu-item + .edu-item {
  border-top: 1px solid var(--line);
}
.edu-icon {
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
.edu-icon svg {
  width: 20px;
  height: 20px;
}
.edu-body {
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.edu-institution {
  font-weight: 800;
  font-size: 1rem;
  color: var(--text);
}
.edu-degree {
  font-size: 0.93rem;
  color: var(--muted);
}
.edu-period {
  font-size: 0.85rem;
  color: var(--muted);
  margin-top: 2px;
}
.edu-grade {
  font-size: 0.85rem;
  color: var(--muted);
  margin-top: 4px;
}
.edu-grade-max {
  color: var(--muted);
  opacity: 0.5;
}
.edu-grade-label {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--accent);
  background: color-mix(in srgb, var(--accent) 10%, transparent);
  border: 1px solid color-mix(in srgb, var(--accent) 28%, transparent);
  border-radius: 5px;
  padding: 1px 6px;
  margin-right: 4px;
}

@media (max-width: 600px) {
  .edu-section { margin-top: 56px; }
  .edu-item { padding: 18px; gap: 14px; }
}
</style>
