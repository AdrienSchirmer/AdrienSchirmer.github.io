<script setup>
const row1 = ['JavaScript', 'TypeScript', 'Vue', 'Node.js', 'Python', 'PostgreSQL', 'Docker']
const row2 = ['Tailwind', 'Bootstrap', 'Vitest', 'AWS', 'Redis', 'Git', 'GitHub', 'N8N']

const icons = {
  JavaScript: 'devicon-javascript-plain',
  TypeScript: 'devicon-typescript-plain',
  Vue: 'devicon-vuejs-plain',
  'Node.js': 'devicon-nodejs-plain',
  Python: 'devicon-python-plain',
  PostgreSQL: 'devicon-postgresql-plain',
  Docker: 'devicon-docker-plain',
  Tailwind: 'devicon-tailwindcss-plain',
  Bootstrap: 'devicon-bootstrap-plain',
  Vitest: 'devicon-vitest-plain',
  AWS: 'devicon-amazonwebservices-plain-wordmark',
  Redis: 'devicon-redis-plain',
  Git: 'devicon-git-plain',
  GitHub: 'devicon-github-original',
}
</script>

<template>
  <div class="skills-wall reveal" aria-label="Technologies" v-reveal="140">
    <div class="skills-lane">
      <div class="skills-track">
        <span v-for="(name, i) in [...row1, ...row1]" :key="`r1-${i}`" class="skill-brand">
          <i v-if="icons[name]" :class="icons[name]"></i>
          <span>{{ name }}</span>
        </span>
      </div>
    </div>
    <div class="skills-lane reverse">
      <div class="skills-track">
        <span v-for="(name, i) in [...row2, ...row2]" :key="`r2-${i}`" class="skill-brand">
          <i v-if="icons[name]" :class="icons[name]"></i>
          <span>{{ name }}</span>
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.skills-wall {
  position: relative;
  margin-top: 4px;
  margin-bottom: 16px;
  padding: 14px 0;
  display: grid;
  gap: 22px;
  overflow: hidden;
}
.skills-lane {
  position: relative;
  overflow: hidden;
  padding: 2px 0;
  -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 12%, #000 88%, transparent 100%);
  mask-image: linear-gradient(90deg, transparent 0%, #000 12%, #000 88%, transparent 100%);
}
.skills-track {
  --skills-gap: clamp(28px, 3.6vw, 56px);
  position: relative;
  z-index: 1;
  width: max-content;
  display: flex;
  align-items: center;
  gap: var(--skills-gap);
  padding: 4px;
  animation: skills-slide-left 30s linear infinite;
}
.skills-lane.reverse .skills-track {
  animation-name: skills-slide-right;
  animation-duration: 34s;
}
.skill-brand {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  color: var(--skill-color);
  font-size: clamp(1.25rem, 2.25vw, 2.1rem);
  font-weight: 700;
  letter-spacing: .01em;
  white-space: nowrap;
}
.skills-lane.reverse .skill-brand { color: var(--skill-color-reverse); }
.skill-brand i { font-size: 1em; line-height: 1; opacity: .92; }

@media (max-width: 760px) {
  .skills-wall { gap: 12px; margin-bottom: 10px; padding: 10px 0; }
  .skills-track { --skills-gap: 22px; }
  .skill-brand { gap: 9px; font-size: 1.1rem; }
}
</style>
