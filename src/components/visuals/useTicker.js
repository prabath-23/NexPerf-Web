import { onMounted, onUnmounted } from 'vue'

// Runs fn every `ms` while mounted. With reduced motion, runs `still` steps once
// so the scene shows a settled frame instead of animating.
export function useTicker(fn, ms, still = 40) {
  let t
  onMounted(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      for (let i = 0; i < still; i++) fn()
      return
    }
    t = setInterval(fn, ms)
  })
  onUnmounted(() => clearInterval(t))
}

export const rand = (a, b) => a + Math.random() * (b - a)
export const pick = (xs) => xs[Math.floor(Math.random() * xs.length)]
export const clock = () => {
  const d = new Date()
  return d.toTimeString().slice(0, 8) + '.' + String(d.getMilliseconds()).padStart(3, '0')
}
