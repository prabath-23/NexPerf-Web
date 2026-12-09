// v-reveal: fades/slides an element in when it enters the viewport.
// v-reveal="index" staggers siblings by index. Uses a rAF-throttled scroll check,
// which behaves consistently across browsers and embedded views.
const pending = new Set()
let raf = 0
let bound = false

const check = () => {
  raf = 0
  const vh = window.innerHeight
  for (const el of pending) {
    const r = el.getBoundingClientRect()
    if (r.top < vh * 0.94) {
      el.classList.add('in')
      pending.delete(el)
    }
  }
}
const schedule = () => { if (!raf) raf = setTimeout(check, 16) }

export const reveal = {
  mounted(el, binding) {
    el.classList.add('rv')
    if (typeof binding.value === 'number') el.style.setProperty('--d', `${Math.min(binding.value, 12) * 70}ms`)
    if (typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.classList.add('in')
      return
    }
    pending.add(el)
    if (!bound) {
      bound = true
      window.addEventListener('scroll', schedule, { passive: true })
      window.addEventListener('resize', schedule)
    }
    schedule()
    setTimeout(schedule, 120)
  },
  unmounted(el) { pending.delete(el) },
}
