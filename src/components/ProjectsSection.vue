<script setup>
import { computed } from 'vue'
import { useI18n } from '../composables/useI18n.js'
import ProjectCard from './ProjectCard.vue'

const { t } = useI18n()

const projects = [
  { name: 'ReparaAra',     descKey: 'projReparaaraDesc',     url: 'https://reparaara.aschirmerprojects.cat',     tags: ['Laravel', 'PHP', 'MySQL'], featured: true  },
  { name: 'FarmaciaSoler', descKey: 'projFarmaciasolerDesc', url: 'https://farmaciasoler.aschirmerprojects.cat', tags: ['Laravel', 'PHP', 'MySQL'], featured: true  },
  { name: 'Deckory',       descKey: 'projDeckoryDesc',       url: 'https://deckory.aschirmerprojects.cat',       tags: ['Laravel', 'PHP', 'MySQL'], featured: true  },
  { name: 'CendraPass',    descKey: 'projCendrapassDesc',    url: 'https://cendrapass.aschirmerprojects.cat',    tags: ['PHP', 'HTML', 'CSS', 'JavaScript'], featured: false, firstMvc: true },
  { name: 'Bingo',         descKey: 'projBingoDesc',         url: 'https://bingo.aschirmerprojects.cat',         tags: ['HTML', 'CSS', 'JavaScript'], featured: false, firstProject: true },
]

const featured   = computed(() => projects.filter(p => p.featured))
const secondary  = computed(() => projects.filter(p => !p.featured))
</script>

<template>
  <section id="projects" class="projects-section">
    <div class="section-intro reveal" v-reveal="0">
      <span class="eyebrow">// work</span>
      <h2 class="section-title">{{ t.projectsTitle }}</h2>
      <p class="section-sub">{{ t.projectsSubtitle }}</p>
    </div>

    <div class="projects-featured">
      <ProjectCard
        v-for="p in featured"
        :key="p.name"
        v-reveal
        class="reveal"
        :name="p.name"
        :description="t[p.descKey]"
        :url="p.url"
        :tags="p.tags"
        :featured="true"
        :featured-label="t.projFeatured"
      />
    </div>

    <div class="projects-secondary">
      <ProjectCard
        v-for="p in secondary"
        :key="p.name"
        v-reveal
        class="reveal"
        :name="p.name"
        :description="t[p.descKey]"
        :url="p.url"
        :tags="p.tags"
        :featured="false"
        :first-project="!!p.firstProject"
        :first-project-label="t.projFirstProject"
        :first-mvc="!!p.firstMvc"
        :first-mvc-label="t.projFirstMvc"
      />
    </div>
  </section>
</template>

<style scoped>
.projects-section {
  margin-top: 80px;
  padding-bottom: 80px;
}
.section-intro { margin-bottom: 36px; }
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
  margin-bottom: 8px;
}
.section-sub { color: var(--muted); font-size: 1.05rem; }
.projects-featured {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}
.projects-secondary {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 18px;
  margin-top: 18px;
}

@media (max-width: 900px) {
  .projects-featured { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 600px) {
  .projects-featured, .projects-secondary { grid-template-columns: 1fr; }
  .projects-section { margin-top: 56px; }
}
</style>
