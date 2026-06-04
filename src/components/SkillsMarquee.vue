<script setup>
const row1 = ['JavaScript', 'TypeScript', 'Vue', 'Node.js', 'Python', 'PostgreSQL', 'Docker', 'Linux', 'MacOS']
const row2 = ['Tailwind', 'Bootstrap', 'Vitest', 'AWS', 'Redis', 'Git', 'GitHub', 'n8n']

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
  Linux: 'devicon-linux-plain',
  MacOS: 'devicon-apple-original',
}
</script>

<template>
  <div class="skills-wall reveal" aria-label="Technologies" v-reveal="140">
    <div class="skills-lane">
      <div class="skills-track">
        <span v-for="(name, i) in [...row1, ...row1]" :key="`r1-${i}`" class="skill-brand">
          <i v-if="icons[name]" :class="icons[name]"></i>
          <svg v-else-if="name === 'n8n'" fill="currentColor" fill-rule="evenodd" viewBox="0 0 24 24" style="width:1em;height:1em;flex:none;line-height:1" xmlns="http://www.w3.org/2000/svg"><path clip-rule="evenodd" d="M24 8.4c0 1.325-1.102 2.4-2.462 2.4-1.146 0-2.11-.765-2.384-1.8h-3.436c-.602 0-1.115.424-1.214 1.003l-.101.592a2.38 2.38 0 01-.8 1.405c.412.354.704.844.8 1.405l.1.592A1.222 1.222 0 0015.719 15h.975c.273-1.035 1.237-1.8 2.384-1.8 1.36 0 2.461 1.075 2.461 2.4S20.436 18 19.078 18c-1.147 0-2.11-.765-2.384-1.8h-.975c-1.204 0-2.23-.848-2.428-2.005l-.101-.592a1.222 1.222 0 00-1.214-1.003H10.97c-.308.984-1.246 1.7-2.356 1.7-1.11 0-2.048-.716-2.355-1.7H4.817c-.308.984-1.246 1.7-2.355 1.7C1.102 14.3 0 13.225 0 11.9s1.102-2.4 2.462-2.4c1.183 0 2.172.815 2.408 1.9h1.337c.236-1.085 1.225-1.9 2.408-1.9 1.184 0 2.172.815 2.408 1.9h.952c.601 0 1.115-.424 1.213-1.003l.102-.592c.198-1.157 1.225-2.005 2.428-2.005h3.436c.274-1.035 1.238-1.8 2.384-1.8C22.898 6 24 7.075 24 8.4zm-1.23 0c0 .663-.552 1.2-1.232 1.2-.68 0-1.23-.537-1.23-1.2 0-.663.55-1.2 1.23-1.2.68 0 1.231.537 1.231 1.2zM2.461 13.1c.68 0 1.23-.537 1.23-1.2 0-.663-.55-1.2-1.23-1.2-.68 0-1.231.537-1.231 1.2 0 .663.55 1.2 1.23 1.2zm6.153 0c.68 0 1.231-.537 1.231-1.2 0-.663-.55-1.2-1.23-1.2-.68 0-1.231.537-1.231 1.2 0 .663.55 1.2 1.23 1.2zm10.462 3.7c.68 0 1.23-.537 1.23-1.2 0-.663-.55-1.2-1.23-1.2-.68 0-1.23.537-1.23 1.2 0 .663.55 1.2 1.23 1.2z"/></svg>
          <span>{{ name }}</span>
        </span>
      </div>
    </div>
    <div class="skills-lane reverse">
      <div class="skills-track">
        <span v-for="(name, i) in [...row2, ...row2]" :key="`r2-${i}`" class="skill-brand">
          <i v-if="icons[name]" :class="icons[name]"></i>
          <svg v-else-if="name === 'n8n'" fill="currentColor" fill-rule="evenodd" viewBox="0 0 24 24" style="width:1em;height:1em;flex:none;line-height:1" xmlns="http://www.w3.org/2000/svg"><path clip-rule="evenodd" d="M24 8.4c0 1.325-1.102 2.4-2.462 2.4-1.146 0-2.11-.765-2.384-1.8h-3.436c-.602 0-1.115.424-1.214 1.003l-.101.592a2.38 2.38 0 01-.8 1.405c.412.354.704.844.8 1.405l.1.592A1.222 1.222 0 0015.719 15h.975c.273-1.035 1.237-1.8 2.384-1.8 1.36 0 2.461 1.075 2.461 2.4S20.436 18 19.078 18c-1.147 0-2.11-.765-2.384-1.8h-.975c-1.204 0-2.23-.848-2.428-2.005l-.101-.592a1.222 1.222 0 00-1.214-1.003H10.97c-.308.984-1.246 1.7-2.356 1.7-1.11 0-2.048-.716-2.355-1.7H4.817c-.308.984-1.246 1.7-2.355 1.7C1.102 14.3 0 13.225 0 11.9s1.102-2.4 2.462-2.4c1.183 0 2.172.815 2.408 1.9h1.337c.236-1.085 1.225-1.9 2.408-1.9 1.184 0 2.172.815 2.408 1.9h.952c.601 0 1.115-.424 1.213-1.003l.102-.592c.198-1.157 1.225-2.005 2.428-2.005h3.436c.274-1.035 1.238-1.8 2.384-1.8C22.898 6 24 7.075 24 8.4zm-1.23 0c0 .663-.552 1.2-1.232 1.2-.68 0-1.23-.537-1.23-1.2 0-.663.55-1.2 1.23-1.2.68 0 1.231.537 1.231 1.2zM2.461 13.1c.68 0 1.23-.537 1.23-1.2 0-.663-.55-1.2-1.23-1.2-.68 0-1.231.537-1.231 1.2 0 .663.55 1.2 1.23 1.2zm6.153 0c.68 0 1.231-.537 1.231-1.2 0-.663-.55-1.2-1.23-1.2-.68 0-1.231.537-1.231 1.2 0 .663.55 1.2 1.23 1.2zm10.462 3.7c.68 0 1.23-.537 1.23-1.2 0-.663-.55-1.2-1.23-1.2-.68 0-1.23.537-1.23 1.2 0 .663.55 1.2 1.23 1.2z"/></svg>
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
