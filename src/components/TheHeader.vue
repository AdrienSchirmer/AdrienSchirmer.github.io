<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useTheme } from '../composables/useTheme.js'
import { useI18n } from '../composables/useI18n.js'

const { theme, toggleTheme } = useTheme()
const { t, toggleLang } = useI18n()

const isScrolled = ref(false)
const activeSection = ref('home')
const menuOpen = ref(false)
let scrollHandler

function closeMenu() { menuOpen.value = false }

onMounted(() => {
  const sections = ['projects', 'experience', 'education']
  const mid = () => window.innerHeight / 2

  scrollHandler = () => {
    isScrolled.value = window.scrollY > 24
    if (menuOpen.value) closeMenu()
    let current = 'home'
    for (const id of sections) {
      const el = document.getElementById(id)
      if (el && el.getBoundingClientRect().top <= mid()) current = id
    }
    activeSection.value = current
  }

  scrollHandler()
  window.addEventListener('scroll', scrollHandler, { passive: true })
  window.addEventListener('resize', scrollHandler)
})
onUnmounted(() => {
  window.removeEventListener('scroll', scrollHandler)
  window.removeEventListener('resize', scrollHandler)
})
</script>

<template>
  <header :class="['site-header', 'container-app', { 'is-scrolled': isScrolled }]">
    <a href="#" class="prompt" draggable="false">adrien_</a>

    <!-- Desktop nav -->
    <nav class="top-nav desktop-nav" aria-label="Main navigation">
      <div class="nav-group" role="list">
        <a href="#" class="nav-link" draggable="false" :class="{ active: activeSection === 'home' }" role="listitem">{{ t.navHome }}</a>
        <a href="#projects" class="nav-link" draggable="false" :class="{ active: activeSection === 'projects' }" role="listitem">{{ t.navProjects }}</a>
        <a href="#experience" class="nav-link" draggable="false" :class="{ active: activeSection === 'experience' }" role="listitem">{{ t.navExperience }}</a>
        <a href="#education" class="nav-link" draggable="false" :class="{ active: activeSection === 'education' }" role="listitem">{{ t.navEducation }}</a>
      </div>
      <button class="lang-btn" type="button" @click="toggleLang" :aria-label="t.langSwitch" :title="t.langSwitch">
        <span class="lang-flag">{{ t.langFlag }}</span>
        <span>{{ t.langLabel }}</span>
        <span class="lang-caret">▾</span>
      </button>
      <a href="https://github.com/AdrienSchirmer" class="icon-btn" draggable="false" target="_blank" rel="noopener" aria-label="GitHub" title="GitHub">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"/></svg>
      </a>
      <a href="https://www.linkedin.com/in/adrien-schirmer-molina-7307912a7/" class="icon-btn" draggable="false" target="_blank" rel="noopener" aria-label="LinkedIn" title="LinkedIn">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
      </a>
      <button class="theme-toggle" type="button" @click="toggleTheme"
        :aria-label="theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'"
        :title="theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'">
        <svg class="icon" :class="{ 'is-active': theme === 'light' }" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="5"/>
          <line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
          <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
        </svg>
        <svg class="icon" :class="{ 'is-active': theme === 'dark' }" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
        </svg>
      </button>
    </nav>

    <!-- Mobile controls -->
    <div class="mobile-controls">
      <button class="lang-btn" type="button" @click="toggleLang" :aria-label="t.langSwitch">
        <span class="lang-flag">{{ t.langFlag }}</span>
        <span class="lang-caret">▾</span>
      </button>
      <button class="theme-toggle" type="button" @click="toggleTheme"
        :aria-label="theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'"
        :title="theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'">
        <svg class="icon" :class="{ 'is-active': theme === 'light' }" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="5"/>
          <line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
          <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
        </svg>
        <svg class="icon" :class="{ 'is-active': theme === 'dark' }" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
        </svg>
      </button>
      <button class="hamburger" :class="{ open: menuOpen }" type="button" @click="menuOpen = !menuOpen" aria-label="Toggle menu">
        <span></span><span></span><span></span>
      </button>
    </div>
  </header>

  <!-- Mobile dropdown -->
  <Teleport to="body">
    <transition name="menu">
      <div v-if="menuOpen" class="mobile-menu" @click.self="closeMenu">
        <nav class="mobile-menu-inner">
          <a href="#" class="mobile-link" :class="{ active: activeSection === 'home' }" @click="closeMenu">{{ t.navHome }}</a>
          <a href="#projects" class="mobile-link" :class="{ active: activeSection === 'projects' }" @click="closeMenu">{{ t.navProjects }}</a>
          <a href="#experience" class="mobile-link" :class="{ active: activeSection === 'experience' }" @click="closeMenu">{{ t.navExperience }}</a>
          <a href="#education" class="mobile-link" :class="{ active: activeSection === 'education' }" @click="closeMenu">{{ t.navEducation }}</a>
          <div class="mobile-menu-divider"></div>
          <div class="mobile-menu-row">
            <a href="https://github.com/AdrienSchirmer" class="mobile-icon-link" target="_blank" rel="noopener" @click="closeMenu">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"/></svg>
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/adrien-schirmer-molina-7307912a7/" class="mobile-icon-link" target="_blank" rel="noopener" @click="closeMenu">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              LinkedIn
            </a>
          </div>
        </nav>
      </div>
    </transition>
  </Teleport>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 30;
  user-select: none;
  -webkit-user-drag: none;
  & a { -webkit-user-drag: none; }
  width: clamp(980px, 90vw, 1240px);
  max-width: calc(100% - 8px);
  padding: 10px 12px;
  border: 1px solid transparent;
  border-radius: 0;
  background: transparent;
  backdrop-filter: blur(0);
  box-shadow: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  overflow: clip;
  transition:
    top .56s cubic-bezier(.16,1,.3,1),
    width .56s cubic-bezier(.16,1,.3,1),
    padding .46s cubic-bezier(.16,1,.3,1),
    border-radius .56s cubic-bezier(.16,1,.3,1),
    border-color .42s ease,
    background-color .42s ease,
    box-shadow .56s cubic-bezier(.16,1,.3,1),
    backdrop-filter .42s ease;
}
.site-header.is-scrolled {
  top: 14px;
  width: clamp(760px, 66vw, 920px);
  padding: 10px 16px;
  border-color: var(--header-scrolled-border);
  border-radius: 999px;
  background: var(--header-scrolled-bg);
  -webkit-backdrop-filter: blur(30px) saturate(165%);
  backdrop-filter: blur(30px) saturate(165%);
  box-shadow: var(--header-scrolled-shadow);
}
.site-header.is-scrolled::before {
  content: '';
  position: absolute;
  inset: 1px;
  border-radius: inherit;
  pointer-events: none;
  background: var(--header-scrolled-before);
}
.site-header::after {
  content: '';
  position: absolute;
  left: 12px; right: 12px; bottom: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,.42), transparent);
  opacity: 0;
  pointer-events: none;
  transition: opacity .26s ease;
}
.site-header.is-scrolled::after { opacity: 1; }

.prompt {
  font-family: var(--font-mono);
  font-size: 1.45rem;
  font-weight: 700;
  letter-spacing: .02em;
  line-height: 1;
  text-decoration: none;
  color: inherit;
}
.top-nav {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: nowrap;
  justify-content: flex-end;
}
.nav-group {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 36px;
  padding: 3px;
  border: 1px solid var(--line);
  border-radius: 11px;
  background: color-mix(in srgb, var(--surface) 92%, transparent);
}
.nav-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 0 14px;
  text-decoration: none;
  border-radius: 8px;
  border: 1px solid transparent;
  font-size: 1rem;
  font-weight: 600;
  color: color-mix(in srgb, var(--text) 88%, var(--muted) 12%);
}
.nav-link.active {
  color: var(--accent);
  background: color-mix(in srgb, var(--surface-softer) 75%, transparent);
  border-color: color-mix(in srgb, var(--line) 80%, transparent);
}
.nav-link:hover { border-color: color-mix(in srgb, var(--line) 40%, var(--accent) 60%); }

.lang-btn, .icon-btn, .theme-toggle {
  height: 36px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: color-mix(in srgb, var(--surface) 92%, transparent);
  color: var(--text);
}
.lang-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 0 11px;
  font: inherit;
  font-size: .95rem;
  font-weight: 600;
  cursor: pointer;
}
.lang-flag {
  font-family: var(--font-mono);
  font-size: .68rem;
  font-weight: 700;
  letter-spacing: .03em;
  color: var(--muted);
}
.lang-caret { color: var(--muted); font-size: .62rem; }
.icon-btn, .theme-toggle {
  width: 36px;
  display: inline-grid;
  place-items: center;
  text-decoration: none;
}
.theme-toggle { position: relative; cursor: pointer; }
.icon-btn:hover, .theme-toggle:hover, .lang-btn:hover {
  border-color: color-mix(in srgb, var(--line) 40%, var(--accent) 60%);
}
.icon-btn svg, .theme-toggle .icon { width: 16px; height: 16px; }
.theme-toggle .icon {
  position: absolute;
  opacity: 0;
  transform: scale(.7) rotate(-20deg);
  transition: opacity .2s ease, transform .2s ease;
}
.theme-toggle .icon.is-active { opacity: 1; transform: none; }

.site-header.is-scrolled .nav-group,
.site-header.is-scrolled .lang-btn,
.site-header.is-scrolled .icon-btn,
.site-header.is-scrolled .theme-toggle,
.site-header.is-scrolled .hamburger {
  border-color: color-mix(in srgb, var(--line) 60%, rgba(255,255,255,.24) 40%);
  background: rgba(255,255,255,.015);
}

/* Mobile */
.mobile-controls { display: none; }

@media (max-width: 760px) {
  .site-header { width: calc(100% - 10px); max-width: calc(100% - 10px); gap: 8px; }
  .site-header.is-scrolled { top: 8px; max-width: 100%; padding: 8px 10px; border-radius: 16px; }
  .prompt { font-size: 1.2rem; }
  .desktop-nav { display: none; }
  .mobile-controls {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .mobile-controls .lang-btn { height: 34px; gap: 5px; }
  .mobile-controls .theme-toggle { height: 34px; width: 34px; }
  .hamburger {
    width: 34px;
    height: 34px;
    border: 1px solid var(--line);
    border-radius: 10px;
    background: color-mix(in srgb, var(--surface) 92%, transparent);
    cursor: pointer;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    padding: 0;
  }
  .hamburger:hover { border-color: color-mix(in srgb, var(--line) 40%, var(--accent) 60%); }
  .hamburger span {
    display: block;
    width: 14px;
    height: 1.5px;
    background: var(--text);
    border-radius: 2px;
    transition: transform .22s ease, opacity .22s ease;
  }
  .hamburger.open span:nth-child(1) { transform: translateY(5.5px) rotate(45deg); }
  .hamburger.open span:nth-child(2) { opacity: 0; }
  .hamburger.open span:nth-child(3) { transform: translateY(-5.5px) rotate(-45deg); }
}
</style>

<style>
/* Mobile menu — global so Teleport works */
.mobile-menu {
  position: fixed;
  inset: 0;
  z-index: 29;
  background: rgba(0,0,0,.3);
  backdrop-filter: blur(2px);
}
.mobile-menu-inner {
  position: absolute;
  top: 60px;
  left: 10px;
  right: 10px;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 16px;
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  box-shadow: 0 16px 40px rgba(0,0,0,.3);
}
.mobile-link {
  display: block;
  padding: 12px 16px;
  border-radius: 10px;
  text-decoration: none;
  font-size: 1rem;
  font-weight: 600;
  color: color-mix(in srgb, var(--text) 88%, var(--muted) 12%);
  border: 1px solid transparent;
  transition: background .14s ease, border-color .14s ease;
}
.mobile-link.active { color: var(--accent); background: color-mix(in srgb, var(--surface-softer) 75%, transparent); border-color: color-mix(in srgb, var(--line) 80%, transparent); }
.mobile-link:hover { background: var(--surface-soft); }
.mobile-menu-divider { height: 1px; background: var(--line); margin: 4px 8px; }
.mobile-menu-row {
  display: flex;
  gap: 8px;
  padding: 4px 8px 8px;
}
.mobile-icon-link {
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px;
  border-radius: 10px;
  border: 1px solid var(--line);
  background: var(--surface-soft);
  text-decoration: none;
  font-size: .9rem;
  font-weight: 600;
  color: var(--muted);
  transition: border-color .14s ease, color .14s ease;
}
.mobile-icon-link svg { width: 16px; height: 16px; }
.mobile-icon-link:hover { color: var(--accent); border-color: var(--accent); }

/* Transition */
.menu-enter-active, .menu-leave-active { transition: opacity .2s ease; }
.menu-enter-active .mobile-menu-inner, .menu-leave-active .mobile-menu-inner { transition: transform .2s ease, opacity .2s ease; }
.menu-enter-from, .menu-leave-to { opacity: 0; }
.menu-enter-from .mobile-menu-inner, .menu-leave-to .mobile-menu-inner { transform: translateY(-8px); opacity: 0; }
</style>
