export const vReveal = {
  mounted(el, binding) {
    if (binding.value !== undefined) {
      el.style.transitionDelay = `${binding.value}ms`
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible')
          observer.unobserve(el)
        }
      },
      { threshold: 0.18 }
    )
    observer.observe(el)
  },
}
