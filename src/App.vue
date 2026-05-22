<template>
  <main class="site-shell">
    <header class="site-top-shell">
      <a class="brand" href="#home" aria-label="NexPerf home">
        <img src="/brand/nexperf-mark.svg" alt="" />
        <span>NexPerf</span>
      </a>
      <p>Local-first runtime intelligence</p>
      <nav aria-label="Primary navigation">
        <a href="https://github.com/prabath-23/NexPerf" target="_blank" rel="noreferrer">
          <Github class="nav-github-icon" :size="19" aria-hidden="true" />
          GitHub
        </a>
        <a href="#release">
          <Download :size="17" aria-hidden="true" />
          Download Preview
        </a>
        <a href="#trust">Docs</a>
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
        <p class="eyebrow">Local-first runtime intelligence</p>
        <h1>Runtime intelligence for every mode of your machine.</h1>
        <p class="hero-lede">
          NexPerf turns local system activity into readable workload insights,
          adaptive telemetry, and contextual actions.
        </p>
        <div class="hero-actions">
          <a class="button primary" href="#release">
            <Download :size="18" aria-hidden="true" />
            Download Preview
          </a>
          <a class="button secondary" href="#modes">
            <Layers :size="18" aria-hidden="true" />
            Explore Modes
          </a>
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
        <p class="eyebrow">Why NexPerf</p>
        <h2>Raw metrics tell you what moved. NexPerf explains what matters.</h2>
        <p>
          CPU, memory, and disk numbers are not enough on their own. NexPerf
          connects pressure signals to workload behavior, process context, and
          practical next actions.
        </p>
      </article>
      <div class="signal-stack-mini">
        <span>Health</span>
        <span>Pressure</span>
        <span>Attribution</span>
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
      <div class="section-heading">
        <p class="eyebrow">Adaptive modes</p>
        <h2>NexPerf adapts to the work happening now.</h2>
      </div>
      <div class="card-grid modes-grid">
        <article v-for="mode in modes" :key="mode.title" class="system-card">
          <div class="card-topline">
            <component :is="mode.icon" :size="22" aria-hidden="true" />
            <span>{{ mode.signal }}</span>
          </div>
          <h3>{{ mode.title }}</h3>
          <p>{{ mode.text }}</p>
          <i class="mode-meter"><b :style="{ width: mode.weight }"></b></i>
        </article>
      </div>
    </section>

    <section id="intelligence" class="section intelligence-section">
      <div class="section-heading">
        <p class="eyebrow">Intelligence layer</p>
        <h2>Signals become context before they become noise.</h2>
      </div>
      <div class="intelligence-list">
        <article v-for="(item, index) in intelligence" :key="item.title">
          <span class="layer-index">{{ String(index + 1).padStart(2, '0') }}</span>
          <component :is="item.icon" :size="21" aria-hidden="true" />
          <div>
            <h3>{{ item.title }}</h3>
            <p>{{ item.text }}</p>
          </div>
        </article>
      </div>
    </section>

    <section id="trust" class="section trust-section">
      <div class="section-heading trust-heading">
        <p class="eyebrow">Local-first by default</p>
        <h2>Observability that respects your machine.</h2>
        <div class="local-flow" aria-label="NexPerf local architecture">
          <span>Collectors</span>
          <i></i>
          <span>Insights</span>
          <i></i>
          <span>Local UI</span>
        </div>
      </div>
      <div class="trust-shell">
        <article v-for="trust in trustItems" :key="trust.title">
          <CircleCheck :size="20" aria-hidden="true" />
          <h3>{{ trust.title }}</h3>
          <p>{{ trust.text }}</p>
        </article>
      </div>
    </section>

    <section id="release" class="release-section section">
      <div class="release-shell">
        <span>NexPerf Preview</span>
        <h2>macOS first. More collectors and modes coming soon.</h2>
        <p>
          Built as a serious downloadable product for people who want to
          understand their machines without cloud ceremony.
        </p>
      </div>
    </section>

    <section class="final-cta">
      <p class="eyebrow">Observe your machine differently.</p>
      <h2>Turn local activity into readable runtime context.</h2>
      <a class="button primary" href="#release">
        <Download :size="18" aria-hidden="true" />
        Download Preview
      </a>
    </section>
  </main>
</template>

<script setup>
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
  Github,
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
