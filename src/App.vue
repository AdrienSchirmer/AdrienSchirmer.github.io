<script setup>
import TheHeader from './components/TheHeader.vue'
import HeroSection from './components/HeroSection.vue'
import SkillsMarquee from './components/SkillsMarquee.vue'
import StatsSection from './components/StatsSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import ExperienceSection from './components/ExperienceSection.vue'
import EducationSection from './components/EducationSection.vue'
import TheFooter from './components/TheFooter.vue'
</script>

<template>
  <div class="bg-glow" aria-hidden="true"></div>
  <div class="bg-grid" aria-hidden="true"></div>
  <TheHeader />
  <main class="container-app pt-14 pb-6">
    <HeroSection />
    <SkillsMarquee />
    <StatsSection />
    <ProjectsSection />
    <ExperienceSection />
    <EducationSection />
  </main>
  <TheFooter />
</template>
