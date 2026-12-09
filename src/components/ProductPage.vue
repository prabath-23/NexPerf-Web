<template>
  <div>
    <section class="page-hero product-hero">
      <div class="grid-bg"></div>
      <div class="orb lime" style="width:44vw;height:44vw;right:-10vw;top:-10vw;opacity:.3"></div>
      <div class="orb violet" style="width:30vw;height:30vw;left:-10vw;bottom:-14vw;opacity:.35"></div>
      <div class="wrap">
        <nav class="crumbs" aria-label="Breadcrumb">
          <a href="/">Home</a><span aria-hidden="true">/</span><a href="/products">Products</a><span aria-hidden="true">/</span>
          <span aria-current="page">{{ product.name }}</span>
        </nav>
        <div class="product-hero-grid">
          <div>
            <div class="p-id">
              <span class="panel-icon lg"><component :is="productIcons[product.slug]" :size="32" aria-hidden="true" /></span>
              <p class="eyebrow">Component {{ String(index + 1).padStart(2, '0') }} of {{ products.length }}</p>
            </div>
            <h1 v-reveal="1">{{ product.name }}</h1>
            <p class="hero-sub" v-reveal="2">{{ product.role }}</p>
            <p v-if="product.tagline" class="hero-tag">{{ product.tagline }}</p>
            <div class="hero-actions">
              <a class="btn primary" :href="config.githubUrl" target="_blank" rel="noreferrer"><GithubMark /> View on GitHub</a>
              <a class="btn ghost" href="/platform">Where it fits <ArrowRight :size="17" /></a>
            </div>
          </div>
          <div v-reveal="2"><ProductVisual :slug="product.slug" :label="product.name" /></div>
        </div>
        <dl v-reveal="3" class="facts">
            <div v-for="g in product.groups" :key="g.title"><dt>{{ g.title }}</dt><dd>{{ g.items.length }}</dd></div>
            <div v-if="lab"><dt>Execution stages</dt><dd>{{ executionLab.steps.length }}</dd></div>
            <div v-if="lab"><dt>Presentation modes</dt><dd>{{ executionLab.modes.length }}</dd></div>
            <div><dt>Platforms</dt><dd class="sm">Linux · Windows · macOS</dd></div>
        </dl>
      </div>
    </section>

    <!-- Execution Lab page -->
    <template v-if="lab">
      <section class="band light">
        <div class="wrap">
          <div v-reveal class="head">
            <p class="eyebrow">Showcase</p>
            <h2>See what happens when you run a command.</h2>
          </div>
          <figure v-reveal class="waterfall" aria-label="Concept: execution timeline of a curl command across user space, kernel and network">
            <div class="wf-head">
              <code><span>$</span> curl https://example.com</code>
              <div class="legend" aria-hidden="true">
                <span><i class="user"></i>User space</span><span><i class="kernel"></i>Kernel</span><span><i class="net"></i>Network</span>
              </div>
            </div>
            <ol>
              <li v-for="(s, i) in executionLab.steps" :key="s">
                <span class="wf-name">{{ s }}</span>
                <span class="wf-track"><i :class="laneOf(i)" :style="{ ...barStyle(i), '--wd': i * 0.08 + 's' }"></i></span>
              </li>
            </ol>
            <figcaption>Concept</figcaption>
          </figure>
        </div>
      </section>
      <section class="band">
        <div class="wrap split">
          <article class="card">
            <h3>Presentation modes</h3>
            <ul class="checks"><li v-for="m in executionLab.modes" :key="m"><Check :size="15" aria-hidden="true" />{{ m }}</li></ul>
          </article>
          <article class="card">
            <h3>Built for</h3>
            <ul class="pills on-light"><li v-for="a in executionLab.audience" :key="a">{{ a }}</li></ul>
            <p class="fine">{{ executionLab.note }}</p>
          </article>
        </div>
      </section>
    </template>

    <Capabilities v-if="product.groups.length" :product="product" />

    <section v-if="product.slug === 'bench'" class="band light">
      <div class="wrap">
        <div v-reveal class="head">
          <p class="eyebrow">What Bench will validate</p>
          <h2>Engineering targets</h2>
          <p class="lead">Aspirational targets, not achieved benchmarks. To be validated by NexPerf Bench.</p>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th scope="col">Metric</th><th scope="col">Target</th><th scope="col">Status</th></tr></thead>
            <tbody><tr v-for="[m, t] in targets" :key="m"><th scope="row">{{ m }}</th><td>{{ t }}</td><td><span class="status">Target</span></td></tr></tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- Prev / next + other products -->
    <section class="band light">
      <div class="wrap">
        <div class="pager">
          <a :href="`/products/${prev.slug}`"><small>Previous</small><b><ArrowLeft :size="16" aria-hidden="true" /> {{ prev.name }}</b></a>
          <a :href="`/products/${next.slug}`" class="r"><small>Next</small><b>{{ next.name }} <ArrowRight :size="16" aria-hidden="true" /></b></a>
        </div>
        <h2 class="sub">Explore the ecosystem</h2>
        <div class="product-grid compact">
          <a v-for="(p, oi) in others" :key="p.slug" v-reveal="oi % 3" class="product-card" :href="`/products/${p.slug}`">
            <span class="panel-icon"><component :is="productIcons[p.slug]" :size="20" aria-hidden="true" /></span>
            <h3>{{ p.name }}</h3>
            <p>{{ p.role }}</p>
          </a>
        </div>
        <p class="fine">Product names are provisional.</p>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { ArrowLeft, ArrowRight, Check, Info, ShieldCheck } from '@lucide/vue'
import GithubMark from './GithubMark.vue'
import ProductVisual from './ProductVisual.vue'
import Capabilities from './Capabilities.vue'
import { productIcons } from '../icons.js'
import { config, executionLab, products, targets } from '../data/nexperf.js'

const props = defineProps({ product: { type: Object, required: true } })
const index = computed(() => products.findIndex((p) => p.slug === props.product.slug))
const prev = computed(() => products[(index.value - 1 + products.length) % products.length])
const next = computed(() => products[(index.value + 1) % products.length])
const others = computed(() => products.filter((p) => p.slug !== props.product.slug))
const lab = computed(() => props.product.slug === 'execution-lab')

const kernel = new Set([1, 3, 4, 5, 6, 8, 12])
const network = new Set([7, 9, 10, 11, 13])
const laneOf = (i) => (network.has(i) ? 'net' : kernel.has(i) ? 'kernel' : 'user')
const barStyle = (i) => {
  const left = (i / executionLab.steps.length) * 88
  const width = network.has(i) ? 14 : 7
  return { left: `${left}%`, width: `${Math.min(width, 100 - left)}%` }
}
</script>
