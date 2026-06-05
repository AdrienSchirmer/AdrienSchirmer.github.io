<script setup>
defineProps({
  name:               { type: String, required: true },
  description:        { type: String, required: true },
  url:                { type: String, required: true },
  tags:               { type: Array,  required: true },
  featured:           { type: Boolean, default: false },
  featuredLabel:      { type: String, default: 'Featured' },
  firstProject:       { type: Boolean, default: false },
  firstProjectLabel:  { type: String, default: 'First project' },
  firstMvc:           { type: Boolean, default: false },
  firstMvcLabel:      { type: String, default: 'First MVC project' },
})
</script>

<template>
  <article class="project-card" :class="{ 'project-card--featured': featured }">
    <div class="flex items-center justify-between min-h-[28px]">
      <span v-if="featured" class="featured-badge">{{ featuredLabel }}</span>
      <span v-if="firstProject" class="first-badge">{{ firstProjectLabel }}</span>
      <span v-if="firstMvc" class="first-badge">{{ firstMvcLabel }}</span>
      <a :href="url" class="ext-link" :class="{ 'ml-auto': featured || firstProject || firstMvc }" target="_blank" rel="noopener" :aria-label="`Visit ${name}`">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
          <polyline points="15 3 21 3 21 9"/>
          <line x1="10" y1="14" x2="21" y2="3"/>
        </svg>
      </a>
    </div>

    <h3 class="project-name">{{ name }}</h3>
    <p class="project-desc">{{ description }}</p>

    <div class="project-footer">
      <div class="flex flex-wrap gap-1.5">
        <span v-for="tag in tags" :key="tag" class="tag">{{ tag }}</span>
      </div>
    </div>
  </article>
</template>

<style scoped>
.project-card {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 14px;
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.project-card.is-visible {
  transition: transform 0.14s ease, border-color 0.14s ease;
}
.project-card:hover {
  transform: translateY(-3px);
  border-color: color-mix(in srgb, var(--line) 30%, var(--accent) 70%);
}
.project-card--featured:hover {
  border: 2px solid color-mix(in srgb, var(--line) 30%, var(--accent) 70%);
  border-top: 2px solid var(--accent);
}
.project-card--featured {
  border-top: 2px solid var(--accent);
}
.featured-badge {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--accent);
  background: color-mix(in srgb, var(--accent) 10%, transparent);
  border: 1px solid color-mix(in srgb, var(--accent) 28%, transparent);
  border-radius: 6px;
  padding: 3px 8px;
}
.first-badge {
  font-family: var(--font-mono);
  font-size: 0.62rem;
  font-weight: 500;
  letter-spacing: 0.04em;
  color: color-mix(in srgb, var(--muted) 60%, transparent);
  padding: 3px 0;
}
.ext-link {
  display: inline-grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border-radius: 8px;
  border: 1px solid var(--line);
  color: var(--muted);
  text-decoration: none;
  flex-shrink: 0;
  transition: color 0.14s ease, border-color 0.14s ease;
}
.ext-link:hover { color: var(--accent); border-color: var(--accent); }
.project-name {
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--text);
  line-height: 1.2;
}
.project-desc {
  font-size: 0.93rem;
  color: var(--muted);
  line-height: 1.58;
  flex: 1;
}
.project-footer {
  margin-top: auto;
  padding-top: 12px;
  border-top: 1px solid var(--line);
}
.tag {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--muted);
  background: var(--surface-soft);
  border: 1px solid var(--line);
  border-radius: 6px;
  padding: 3px 8px;
}
</style>
