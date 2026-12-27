// Fade elements in as they scroll into view, and out again when they leave, like the Framer
// template does. Elements opt in with the data-reveal attribute.
const items = document.querySelectorAll<HTMLElement>('[data-reveal]')

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) entry.target.classList.toggle('is-in', entry.isIntersecting)
    },
    { threshold: 0.15, rootMargin: '0px 0px -10% 0px' },
  )
  items.forEach((item) => observer.observe(item))
} else {
  items.forEach((item) => item.classList.add('is-in'))
}
