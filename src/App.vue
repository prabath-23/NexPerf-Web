<template>
  <main class="site-shell" :style="parallaxStyle">
    <header class="site-top-shell">
      <a class="brand" href="#home" aria-label="NexPerf home">
        <img src="/brand/nexperf-mark.svg" alt="" />
        <span>
          NexPerf
        </span>
      </a>
      <nav aria-label="Primary navigation">
        <a href="https://github.com/prabath-23/NexPerf" target="_blank" rel="noreferrer">
          <svg class="nav-github-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M12 2C6.48 2 2 6.58 2 12.24c0 4.52 2.87 8.35 6.84 9.7.5.09.68-.22.68-.49v-1.9c-2.78.62-3.37-1.22-3.37-1.22-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.36-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.71 0 0 .84-.28 2.75 1.05A9.35 9.35 0 0 1 12 6.95c.85 0 1.7.12 2.5.34 1.91-1.33 2.75-1.05 2.75-1.05.55 1.4.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9v2.8c0 .27.18.59.69.49A10.16 10.16 0 0 0 22 12.24C22 6.58 17.52 2 12 2Z"
            />
          </svg>
          GitHub
        </a>
        <button
          type="button"
          aria-controls="nav-install-commands"
          :aria-expanded="isInstallSurfaceOpen('nav').toString()"
          @click="revealInstallCommands('nav', { copy: true })"
        >
          <Download :size="17" aria-hidden="true" />
          Download
        </button>
        <div
          v-if="isInstallSurfaceOpen('nav')"
          id="nav-install-commands"
          class="install-command-panel nav-install-popover"
        >
          <span>{{ installCopied ? 'Copied install commands' : 'Homebrew install' }}</span>
          <code v-for="command in installCommandLines" :key="`nav-${command}`">{{ command }}</code>
        </div>
      </nav>
    </header>

    <section id="home" class="hero-section">
      <div class="hero-panel">
        <div class="hero-panel-bar" aria-hidden="true">
          <span></span>
          <span></span>
          <span></span>
        </div>
        <div class="runtime-orbit" aria-hidden="true">
          <span>82</span>
          <small>runtime</small>
        </div>
        <p class="eyebrow">NexPerf Preview</p>
        <h1>Understand your machine before it slows you down.</h1>
        <p class="hero-lede">
          A local-first observability workspace for workload pressure,
          process behavior, storage saturation, and runtime health.
        </p>
        <div class="hero-actions">
          <button
            class="button primary"
            type="button"
            aria-controls="hero-install-commands"
            :aria-expanded="isInstallSurfaceOpen('hero').toString()"
            @click="revealInstallCommands('hero', { copy: true })"
          >
            <Download :size="18" aria-hidden="true" />
            Download
          </button>
          <a class="button secondary" href="#modes">
            <Layers :size="18" aria-hidden="true" />
            Explore Modes
          </a>
        </div>
        <div
          v-if="isInstallSurfaceOpen('hero')"
          id="hero-install-commands"
          class="install-command-panel hero-install-panel"
        >
          <span>{{ installCopied ? 'Copied install commands' : 'Homebrew install' }}</span>
          <code v-for="command in installCommandLines" :key="`hero-${command}`">{{ command }}</code>
        </div>
        <div class="trust-chips" aria-label="NexPerf trust signals">
          <span>Local-first</span>
          <span>Adaptive</span>
          <span>Contextual</span>
        </div>
      </div>
    </section>

    <section class="signal-section section" aria-label="NexPerf positioning">
      <article class="signal-primary">
        <span class="signal-kicker">Why NexPerf</span>
        <h2>System monitors show numbers. NexPerf turns them into workload context.</h2>
        <p>
          Instead of asking you to interpret CPU, memory, and disk charts,
          NexPerf connects local telemetry to the process behavior and pressure
          signals that actually need attention.
        </p>
        <div class="signal-proof">
          <span>raw metric</span>
          <i></i>
          <span>runtime signal</span>
          <i></i>
          <span>next action</span>
        </div>
      </article>
      <div class="signal-stack-mini">
        <article>
          <span>01</span>
          <strong>Pressure reasoning</strong>
          <p>Stable, bursty, recovering, or saturated.</p>
        </article>
        <article>
          <span>02</span>
          <strong>Workload attribution</strong>
          <p>Which app, helper, or service is responsible.</p>
        </article>
        <article>
          <span>03</span>
          <strong>Contextual action</strong>
          <p>What to inspect, close, clear, or defer.</p>
        </article>
      </div>
    </section>

    <section id="showcase" class="product-showcase section">
      <div class="section-heading centered">
        <p class="eyebrow">Product showcase</p>
        <h2>The NexPerf workspace, presented as a product.</h2>
        <p>
          NexPerf presents system telemetry as workload context: health, pressure,
          process behavior, storage saturation, and the next useful action.
        </p>
      </div>
      <div class="showcase-frame">
        <div class="showcase-frame-top">
          <span>Live preview</span>
          <i></i>
          <span>Generated telemetry</span>
        </div>
        <ProductWindow />
      </div>
    </section>

    <section id="modes" class="section modes-section">
      <div class="modes-shell">
        <div class="modes-copy">
          <span class="coming-soon-pill">Coming soon</span>
          <p class="eyebrow">Adaptive modes</p>
          <h2>Mode-aware observability is the next NexPerf layer.</h2>
          <p>
            NexPerf will tune telemetry priorities around the way your machine is being used,
            so the workspace can surface the right workload context without changing tools.
          </p>
        </div>
        <div class="modes-roadmap" aria-label="Adaptive modes coming soon">
          <article v-for="mode in modes" :key="mode.title" class="mode-roadmap-card">
            <div>
              <component :is="mode.icon" :size="22" aria-hidden="true" />
              <span>{{ mode.signal }}</span>
            </div>
            <h3>{{ mode.title }}</h3>
            <p>{{ mode.text }}</p>
            <i><b :style="{ width: mode.weight }"></b></i>
          </article>
        </div>
        <div class="mode-preview-rail" aria-hidden="true">
          <span>Observe</span>
          <i></i>
          <span>Classify</span>
          <i></i>
          <span>Adapt</span>
        </div>
      </div>
    </section>

    <section id="intelligence" class="section intelligence-section">
      <div class="intelligence-copy">
        <p class="eyebrow">Intelligence layer</p>
        <h2>From raw samples to readable machine state.</h2>
        <p>
          NexPerf groups local telemetry into a small decision loop: identify the
          workload, understand the pressure, then surface the next useful action.
        </p>
      </div>
      <div class="intelligence-console" aria-label="NexPerf intelligence pipeline">
        <div class="intelligence-console-bar">
          <span>runtime pipeline</span>
          <i></i>
          <span>local signals</span>
        </div>
        <div class="intelligence-flow">
          <article v-for="(item, index) in intelligence.slice(0, 3)" :key="item.title">
            <span>{{ String(index + 1).padStart(2, '0') }}</span>
            <component :is="item.icon" :size="22" aria-hidden="true" />
            <div>
              <h3>{{ item.title }}</h3>
              <p>{{ item.text }}</p>
            </div>
          </article>
        </div>
        <div class="intelligence-grid">
          <article v-for="(item, index) in intelligence.slice(3)" :key="item.title">
            <span>{{ String(index + 4).padStart(2, '0') }}</span>
            <component :is="item.icon" :size="20" aria-hidden="true" />
            <strong>{{ item.title }}</strong>
            <p>{{ item.text }}</p>
          </article>
        </div>
      </div>
    </section>

    <section id="trust" class="section trust-section">
      <div class="trust-panel">
        <div class="trust-copy">
          <p class="eyebrow">Local-first trust</p>
          <h2>Telemetry stays close to the machine.</h2>
          <p>
            NexPerf is designed around local collection, readable runtime signals,
            and lightweight polling before any cloud dependency enters the story.
          </p>
          <div class="local-trace" aria-label="NexPerf local architecture">
            <span>Collectors</span>
            <i></i>
            <span>Local API</span>
            <i></i>
            <span>Workspace</span>
            <i></i>
            <span>Actions</span>
          </div>
        </div>
        <div class="trust-principles">
          <article v-for="trust in trustItems" :key="trust.title">
            <CircleCheck :size="18" aria-hidden="true" />
            <div>
              <h3>{{ trust.title }}</h3>
              <p>{{ trust.text }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section id="release" class="release-section section">
      <div class="release-shell">
        <div class="release-copy">
          <span>NexPerf Preview</span>
          <h2>macOS first. More collectors and modes coming soon.</h2>
          <p>
            Built as a serious downloadable product for people who want to
            understand their machines without cloud ceremony.
          </p>
        </div>
        <div class="release-install">
          <p class="eyebrow">Observe your machine differently.</p>
          <h3>Turn local activity into readable runtime context.</h3>
          <button
            class="button primary"
            type="button"
            aria-controls="install-commands"
            :aria-expanded="isInstallSurfaceOpen('release').toString()"
            @click="revealInstallCommands('release')"
          >
            <Download :size="18" aria-hidden="true" />
            Download
          </button>
          <div v-if="isInstallSurfaceOpen('release')" id="install-commands" class="install-command-panel">
            <span>{{ installCopied ? 'Copied install commands' : 'Homebrew install' }}</span>
            <code v-for="command in installCommandLines" :key="`release-${command}`">
              {{ command }}
            </code>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import {
  Activity,
  Battery,
  Briefcase,
  CircleCheck,
  Cpu,
  Database,
  Download,
  Gamepad2,
  Gauge,
  HardDrive,
  Layers,
  Lock,
  Palette,
  Shield,
  Sparkles,
  Terminal,
  Zap,
} from '@lucide/vue'
import ProductWindow from './components/ProductWindow.vue'

const scrollY = ref(0)
const activeInstallSurface = ref(null)
const installCopied = ref(false)
let parallaxFrame = 0

const installCommands = [
  'brew tap prabath-23/nexperf',
  'brew install nexperf',
  'nexperf start',
  'nexperf open',
]
const installCommandLines = computed(() =>
  installCommands.map((command, index) =>
    index === installCommands.length - 1 ? command : `${command} &&`,
  ),
)
const installCommandText = computed(() => installCommands.join(' && '))

const isInstallSurfaceOpen = (surface) => activeInstallSurface.value === surface

const revealInstallCommands = async (surface, { copy = false } = {}) => {
  activeInstallSurface.value = surface

  if (!copy) return

  try {
    await navigator.clipboard.writeText(installCommandText.value)
    installCopied.value = true
    window.setTimeout(() => {
      installCopied.value = false
    }, 1800)
  } catch {
    installCopied.value = false
  }
}

const parallaxStyle = computed(() => ({
  '--scroll-y': scrollY.value.toFixed(2),
}))

const syncParallax = () => {
  parallaxFrame = 0
  scrollY.value = window.scrollY || 0
}

const requestParallax = () => {
  if (parallaxFrame) return
  parallaxFrame = window.requestAnimationFrame(syncParallax)
}

onMounted(() => {
  syncParallax()
  window.addEventListener('scroll', requestParallax, { passive: true })
  window.addEventListener('resize', requestParallax)
})

onUnmounted(() => {
  window.removeEventListener('scroll', requestParallax)
  window.removeEventListener('resize', requestParallax)
  if (parallaxFrame) window.cancelAnimationFrame(parallaxFrame)
})

const modes = [
  {
    title: 'Developer',
    icon: Terminal,
    signal: 'Builds',
    weight: '78%',
    text: 'Prioritizes IDEs, local servers, package caches, build artifacts, and browser-heavy workflows.',
  },
  {
    title: 'Creator',
    icon: Palette,
    signal: 'Exports',
    weight: '86%',
    text: 'Tracks memory pressure, disk throughput, exports, scratch files, and media-heavy process behavior.',
  },
  {
    title: 'Productivity',
    icon: Briefcase,
    signal: 'Focus',
    weight: '64%',
    text: 'Watches collaboration apps, browser tabs, meeting load, and background pressure during focused work.',
  },
  {
    title: 'Secure',
    icon: Lock,
    signal: 'Integrity',
    weight: '72%',
    text: 'Highlights unusual process behavior, unexpected background activity, and sensitive system changes.',
  },
  {
    title: 'Battery',
    icon: Battery,
    signal: 'Energy',
    weight: '58%',
    text: 'Frames telemetry around energy usage, sustained wakeups, display load, and battery impact.',
  },
  {
    title: 'Gaming',
    icon: Gamepad2,
    signal: 'Latency',
    weight: '82%',
    text: 'Focuses on frame-sensitive workload pressure, background tasks, thermals, and resource contention.',
  },
]

const intelligence = [
  {
    title: 'Workload attribution',
    icon: Activity,
    text: 'See which apps, helpers, and services are creating sustained pressure.',
  },
  {
    title: 'Pressure reasoning',
    icon: Zap,
    text: 'Understand whether the machine is bursty, recovering, saturated, or stable.',
  },
  {
    title: 'Historical telemetry',
    icon: Database,
    text: 'Local history shows when pressure started and what changed around it.',
  },
  {
    title: 'Runtime health',
    icon: Gauge,
    text: 'A readable state of the machine, tuned for the current mode.',
  },
  {
    title: 'Process context',
    icon: Cpu,
    text: 'Processes are grouped into meaningful workload categories instead of raw lists.',
  },
  {
    title: 'Reasoned actions',
    icon: Sparkles,
    text: 'Recommendations stay practical: clear artifacts, reduce background load, or inspect a source.',
  },
]

const trustItems = [
  {
    title: 'Runs locally',
    text: 'Collection, API, and workspace are designed around the machine in front of you.',
  },
  {
    title: 'Lightweight polling',
    text: 'Continuous visibility without becoming the reason your machine feels slower.',
  },
  {
    title: 'Transparent telemetry',
    text: 'Signals are explainable and readable instead of hidden behind opaque scores.',
  },
  {
    title: 'No unnecessary cloud dependency',
    text: 'NexPerf is useful before accounts, sync, or remote infrastructure enter the story.',
  },
]
</script>
