<script setup>
const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer container-app">
    <span class="font-mono text-muted text-sm">adrien_</span>
    <span class="text-muted text-sm">© {{ year }} Adrien Schirmer Molina</span>
    <div class="links">
      <a href="https://github.com/AdrienSchirmer" target="_blank" rel="noopener">GitHub</a>
      <a href="https://www.linkedin.com/in/adrien-schirmer-molina-7307912a7/" target="_blank" rel="noopener">LinkedIn</a>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 24px 0 32px;
  border-top: 1px solid var(--line);
  margin-top: 40px;
}
.links {
  display: flex;
  gap: 20px;
}
.links a {
  font-size: 0.9rem;
  color: var(--muted);
  text-decoration: none;
  transition: color 0.14s ease;
}
.links a:hover {
  color: var(--accent);
}

@media (max-width: 600px) {
  .footer { flex-direction: column; align-items: flex-start; gap: 10px; }
}
</style>
