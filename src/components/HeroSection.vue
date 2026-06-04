<script setup>
import { useI18n } from '../composables/useI18n.js'
const { t } = useI18n()
</script>

<template>
  <section class="hero">
    <div class="hero-copy reveal" v-reveal="0">
      <span class="eyebrow">// me</span>
      <h1>Adrien<br/>Schirmer</h1>
      <a href="mailto:adrienmolina94@gmail.com" class="open-to-work">
        <span class="otw-dot" aria-hidden="true"></span>
        Open to work
      </a>
      <p class="summary" v-html="t.summary"></p>
      <p class="location">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
          <circle cx="12" cy="10" r="3"/>
        </svg>
        {{ t.location }}
      </p>
      <div class="cta-row">
        <a href="#" class="cta-btn cta-btn--disabled" tabindex="-1" aria-disabled="true" @click.prevent :data-soon="t.comingSoon">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
          {{ t.resumeBtn }}
        </a>
        <a href="mailto:adrienmolina94@gmail.com" class="cta-btn cta-btn--outline">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
            <polyline points="22,6 12,13 2,6"/>
          </svg>
          {{ t.contactBtn }}
        </a>
      </div>
    </div>

    <div class="hero-visual reveal" v-reveal="70">
      <div class="profile-blob">
        <img src="/adrien.jpeg" alt="Adrien Schirmer" draggable="false" @contextmenu.prevent />
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 34px;
  align-items: center;
  min-height: clamp(460px, 70vh, 640px);
}
.open-to-work {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 14px;
  padding: 6px 14px;
  border-radius: 999px;
  border: 1px solid rgba(34, 197, 94, 0.35);
  background: rgba(34, 197, 94, 0.08);
  color: rgb(34, 197, 94);
  font-size: 0.88rem;
  font-weight: 600;
  text-decoration: none;
  width: fit-content;
  transition: background 0.14s ease, border-color 0.14s ease;
}
.open-to-work:hover {
  background: rgba(34, 197, 94, 0.14);
  border-color: rgba(34, 197, 94, 0.6);
}
.otw-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgb(34, 197, 94);
  flex-shrink: 0;
  animation: pulse-green 2s ease-in-out infinite;
}
@keyframes pulse-green {
  0%, 100% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.5); }
  50%       { box-shadow: 0 0 0 5px rgba(34, 197, 94, 0); }
}
.eyebrow {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--accent);
  margin-bottom: 10px;
}
.hero-copy h1 {
  font-size: clamp(3rem, 7vw, 5.15rem);
  line-height: 1.02;
  color: var(--accent);
  margin-bottom: 14px;
}
.summary {
  max-width: 30ch;
  font-size: clamp(1.02rem, 2.1vw, 1.6rem);
  color: color-mix(in srgb, var(--text) 76%, var(--muted) 24%);
}
.summary :deep(strong) { color: var(--text); }
.location {
  margin-top: 12px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--muted);
  font-size: 1.05rem;
}
.location svg { width: 16px; height: 16px; }
.cta-row {
  margin-top: 22px;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.cta-btn {
  border: 1px solid color-mix(in srgb, var(--accent) 68%, #000 32%);
  background: linear-gradient(120deg, var(--accent), var(--accent-strong));
  color: #fff;
  text-decoration: none;
  border-radius: 10px;
  padding: 10px 16px;
  font-size: 1.1rem;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.cta-btn--outline {
  background: transparent;
  color: var(--accent);
  border-color: var(--accent);
}
.cta-btn--disabled {
  opacity: 0.4;
  cursor: not-allowed;
  position: relative;
}
.cta-btn--disabled:hover {
  opacity: 0.55;
}
.cta-btn--disabled::after {
  content: attr(data-soon);
  position: absolute;
  bottom: calc(100% + 8px);
  left: 50%;
  transform: translateX(-50%);
  background: var(--surface-softer);
  border: 1px solid var(--line);
  color: var(--text);
  font-size: 0.72rem;
  font-family: var(--font-mono);
  font-weight: 700;
  letter-spacing: 0.08em;
  white-space: nowrap;
  padding: 5px 10px;
  border-radius: 7px;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.14s ease;
}
.cta-btn--disabled:hover::after {
  opacity: 1;
}
.hero-visual { display: grid; place-items: center; }
.profile-blob {
  position: relative;
  width: min(430px, 82vw);
  aspect-ratio: 0.82;
  clip-path: path("M214 18C281 6 349 54 378 120C406 184 406 271 370 334C334 397 262 434 192 424C124 415 67 362 36 298C4 234 -2 157 37 103C77 50 143 30 214 18Z");
  background: var(--profile-blob-bg);
  overflow: hidden;
  border: 1px solid rgba(255,255,255,.28);
}
.profile-blob img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 92%;
  user-select: none;
  pointer-events: none;
}

@media (max-width: 1060px) {
  .hero { grid-template-columns: 1fr; gap: 28px; min-height: auto; }
  .hero-visual { order: -1; }
  .summary { max-width: 100%; }
}
@media (max-width: 760px) {
  .cta-btn { width: 100%; justify-content: center; }
  .profile-blob { width: min(360px, 88vw); }
}
</style>
