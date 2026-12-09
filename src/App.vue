<template>
  <a class="skip" href="#main">Skip to content</a>

  <header class="nav" :class="{ scrolled: scrolled || !!product }">
    <div class="wrap nav-inner">
      <a class="brand" href="/" aria-label="NexPerf home">
        <LogoMark />
        <span>nexperf</span>
      </a>
      <nav id="primary-nav" aria-label="Primary" :class="{ open: menuOpen }">
        <div class="dd" @keydown.esc="productsOpen = false">
          <button type="button" class="dd-btn" aria-controls="products-menu" :aria-expanded="String(productsOpen)"
                  @click="productsOpen = !productsOpen">
            Products <ChevronDown :size="16" aria-hidden="true" />
          </button>
          <div v-show="productsOpen" id="products-menu" class="dd-menu">
            <a v-for="p in products" :key="p.slug" :href="`/products/${p.slug}`">
              <component :is="productIcons[p.slug]" :size="18" aria-hidden="true" />
              <span><b>{{ p.name }}</b><small>{{ p.role }}</small></span>
            </a>
          </div>
        </div>
        <a v-for="[label, href] in pages" :key="href" :href="href" :aria-current="path === href ? 'page' : undefined">{{ label }}</a>
      </nav>
      <div class="nav-cta">
        <a class="btn ghost sm" :href="config.githubUrl" target="_blank" rel="noreferrer"><GithubMark /> GitHub</a>
      </div>
      <button class="menu-btn" type="button" aria-controls="primary-nav" :aria-expanded="String(menuOpen)"
              :aria-label="menuOpen ? 'Close menu' : 'Open menu'" @click="menuOpen = !menuOpen">
        <X v-if="menuOpen" :size="22" /><Menu v-else :size="22" />
      </button>
    </div>
  </header>

  <main id="main">
    <transition name="page">
      <ProductPage v-if="product" :key="product.slug" :product="product" />
      <component :is="view" v-else :key="cleanPath" />
    </transition>
  </main>

  <footer class="footer">
    <div class="wrap footer-grid">
      <div>
        <a class="brand" href="/"><LogoMark /><span>nexperf</span></a>
        <p class="fine">Cybersecurity, observability and system intelligence for Linux, Windows and macOS.</p>
      </div>
      <div>
        <h3>Products</h3>
        <a v-for="p in products.slice(0, 5)" :key="p.slug" :href="`/products/${p.slug}`">{{ p.name }}</a>
      </div>
      <div>
        <h3>&nbsp;</h3>
        <a v-for="p in products.slice(5)" :key="p.slug" :href="`/products/${p.slug}`">{{ p.name }}</a>
      </div>
      <div>
        <h3>Company</h3>
        <a v-for="[label, href] in pages" :key="href" :href="href">{{ label }}</a>
        <a :href="config.githubUrl" target="_blank" rel="noreferrer">GitHub</a>
        <a v-if="config.blogUrl" :href="config.blogUrl">Blog</a>
        <a v-if="config.waitlistUrl" :href="config.waitlistUrl">Waitlist</a>
      </div>
    </div>
    <p class="footer-word" aria-hidden="true">nexperf</p>
    <div class="wrap footer-base">
      <span>Built by Prabath · <a href="https://prabath.in">prabath.in</a></span>
      <span>Product names are provisional.</span>
    </div>
  </footer>
</template>

<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { ChevronDown, Menu, X } from '@lucide/vue'
import HomeView from './pages/HomeView.vue'
import ProductsView from './pages/ProductsView.vue'
import PlatformView from './pages/PlatformView.vue'
import BenchmarksView from './pages/BenchmarksView.vue'
import RoadmapView from './pages/RoadmapView.vue'
import SolutionsView from './pages/SolutionsView.vue'
import EngineeringView from './pages/EngineeringView.vue'
import NotFoundView from './pages/NotFoundView.vue'
import ProductPage from './components/ProductPage.vue'
import GithubMark from './components/GithubMark.vue'
import LogoMark from './components/LogoMark.vue'
import { productIcons } from './icons.js'
import { config, hero, products } from './data/nexperf.js'

const pages = [
  ['Platform', '/platform'], ['Solutions', '/solutions'], ['Benchmarks', '/benchmarks'],
  ['Roadmap', '/roadmap'], ['Engineering', '/engineering'],
]
const routes = {
  '/': [HomeView, null], '/products': [ProductsView, 'Products'], '/platform': [PlatformView, 'Platform'],
  '/benchmarks': [BenchmarksView, 'Engineering targets'], '/roadmap': [RoadmapView, 'Roadmap'],
  '/solutions': [SolutionsView, 'Solutions'], '/engineering': [EngineeringView, 'Engineering'],
}

const path = ref(window.location.pathname)
const menuOpen = ref(false)
const productsOpen = ref(false)
const scrolled = ref(false)

const cleanPath = computed(() => path.value.replace(/\/+$/, '') || '/')
const view = computed(() => (routes[cleanPath.value] || [NotFoundView])[0])
const product = computed(() => {
  const m = path.value.match(/^\/products\/([\w-]+)\/?$/)
  return m ? products.find((p) => p.slug === m[1]) || null : null
})

const scrollToHash = (hash) => {
  const el = hash && document.getElementById(hash.slice(1))
  if (el) el.scrollIntoView({ behavior: 'instant' })
  else window.scrollTo({ top: 0, behavior: 'instant' })
}

// Minimal client-side router: intercept same-origin links.
const onClick = async (e) => {
  if (!e.target.closest('.dd')) productsOpen.value = false
  const a = e.target.closest('a')
  if (!a || a.target || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
  const url = new URL(a.href, location.href)
  if (url.origin !== location.origin) return
  e.preventDefault()
  menuOpen.value = false
  productsOpen.value = false
  if (url.pathname + url.hash !== location.pathname + location.hash) history.pushState({}, '', url.pathname + url.hash)
  window.scrollTo({ top: 0, behavior: 'instant' })
  path.value = url.pathname
  await nextTick()
  scrollToHash(url.hash)
}
const onPop = async () => { path.value = location.pathname; await nextTick(); scrollToHash(location.hash) }
const onScroll = () => { scrolled.value = window.scrollY > 8 }

watch([product, cleanPath], ([p, c]) => {
  const name = p ? p.name : routes[c] ? routes[c][1] : 'Page not found'
  document.title = name ? `${name} | NexPerf` : `NexPerf | ${hero.tagline}`
}, { immediate: true })

onMounted(() => {
  document.addEventListener('click', onClick)
  window.addEventListener('popstate', onPop)
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
  if (location.hash) nextTick(() => scrollToHash(location.hash))
})
onUnmounted(() => {
  document.removeEventListener('click', onClick)
  window.removeEventListener('popstate', onPop)
  window.removeEventListener('scroll', onScroll)
})
</script>
