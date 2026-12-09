<template>
  <div>
    <!-- HERO -->
    <section v-if="has('hero')" id="top" class="hero dark">
      <div class="wrap hero-grid">
        <div class="hero-copy">
          <a class="announce" href="/roadmap">
            <span class="dot"></span> Rebuilding from scratch · Phase {{ config.currentPhase }} underway <ArrowRight :size="15" />
          </a>
          <h1>Understand what happens inside every system you run.</h1>
          <p class="hero-sub">{{ hero.statement }}</p>
          <p class="hero-tag">{{ hero.tagline }}</p>
          <div class="hero-actions">
            <a class="btn primary" :href="config.githubUrl" target="_blank" rel="noreferrer"><GithubMark /> View on GitHub</a>
            <a class="btn ghost" href="/products">Explore the ecosystem <ArrowRight :size="17" /></a>
          </div>
          <p class="os-line"><span>Linux</span><span>Windows</span><span>macOS</span></p>
        </div>

        <figure class="hero-visual" aria-label="Concept illustration of NexPerf Studio showing a process tree and correlated events">
          <div class="win">
            <div class="win-bar"><i></i><i></i><i></i><span>NexPerf Studio · investigation</span></div>
            <div class="win-body">
              <div class="tree">
                <p class="pane-label">Process tree</p>
                <ul>
                  <li><b>systemd</b> <em>pid 1</em></li>
                  <li class="l1"><b>sshd</b> <em>auth · accepted</em></li>
                  <li class="l2"><b>bash</b> <em>user session</em></li>
                  <li class="l3 hot"><b>curl</b> <em>dns · tcp · tls</em></li>
                  <li class="l3"><b>tar</b> <em>file write</em></li>
                </ul>
              </div>
              <div class="events">
                <p class="pane-label">Correlated events</p>
                <ol>
                  <li><span class="t">12:04:11.210</span><span class="k ok">exec</span>/usr/bin/curl</li>
                  <li><span class="t">12:04:11.214</span><span class="k net">dns</span>A query · 4.1 ms</li>
                  <li><span class="t">12:04:11.231</span><span class="k net">connect</span>tcp/443</li>
                  <li><span class="t">12:04:11.262</span><span class="k sec">tls</span>handshake complete</li>
                  <li><span class="t">12:04:11.410</span><span class="k ok">exit</span>status 0</li>
                </ol>
                <div class="explain">
                  <Sparkles :size="15" />
                  <p><b>Observed:</b> 5 events from 1 process. <b>Inferred:</b> outbound HTTPS request. No kernel events invented.</p>
                </div>
              </div>
            </div>
          </div>
          <figcaption>Concept</figcaption>
        </figure>
      </div>
    </section>

    <!-- DIFFERENTIATORS -->
    <section v-if="has('pillars')" class="pillars" aria-labelledby="pillars-h">
      <div class="wrap">
        <h2 id="pillars-h" class="sr-only">Primary differentiators</h2>
        <div class="pillar-grid">
          <article v-for="(d, i) in hero.differentiators" :key="d" class="pillar">
            <component :is="pillarIcons[i]" :size="26" aria-hidden="true" />
            <h3>{{ d }}</h3>
            <p>{{ pillarCopy[i] }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- POSITIONING -->
    <section v-if="has('why')" class="band light" aria-labelledby="why-h">
      <div class="wrap split">
        <div>
          <p class="eyebrow">Why NexPerf</p>
          <h2 id="why-h">A cybersecurity, observability and system intelligence ecosystem.</h2>
        </div>
        <div>
          <p class="lead">{{ positioning.origin }}</p>
          <p class="callout">{{ positioning.notThis }}</p>
        </div>
      </div>
    </section>

    <!-- PLATFORM / ECOSYSTEM -->
    <section v-if="has('ecosystem')" id="platform" class="band" aria-labelledby="eco-h">
      <div class="wrap">
        <div v-if="!hideEcoArt" class="eco-art"><PageIllustration variant="ecosystem" /></div>
        <div v-if="!hideHead.includes('ecosystem')" v-reveal class="head center">
          <p class="eyebrow">The ecosystem</p>
          <h2 id="eco-h">Ten components. One responsibility each.</h2>
          <p class="lead">
            Modular like the Elastic stack. Every component has one clearly defined responsibility and can be
            used independently or as part of the whole ecosystem.
          </p>
        </div>
        <div v-else-if="altHeads.ecosystem" v-reveal class="head center"><p class="eyebrow">{{ altHeads.ecosystem[0] }}</p><h2>{{ altHeads.ecosystem[1] }}</h2></div>

        <div class="product-grid">
          <a v-for="(p, pi) in products" :key="p.slug" v-reveal="pi % 3" class="product-card" :href="`/products/${p.slug}`">
            <span class="idx-tag">{{ String(pi + 1).padStart(2, '0') }}</span>
            <span class="panel-icon"><component :is="productIcons[p.slug]" :size="22" aria-hidden="true" /></span>
            <h3>{{ p.name }}</h3>
            <p>{{ p.role }}</p>
            <span class="more">Learn more <ArrowRight :size="15" aria-hidden="true" /></span>
          </a>
        </div>
        <p class="fine center">Product names are provisional.</p>
      </div>
    </section>

    <!-- EXECUTION LAB -->
    <section v-if="has('lab')" id="execution-lab" class="band dark" aria-labelledby="lab-h">
      <div class="wrap">
        <div class="split lab-top">
          <div>
            <p class="eyebrow">NexPerf Execution Lab</p>
            <h2 id="lab-h">See what happens when you run a command.</h2>
            <p class="lead">
              Follow a single command from the shell through process creation, system calls, the network
              stack and back, on a timeline built from collected telemetry.
            </p>
          </div>
          <div>
            <p class="mini-label">Built for</p>
            <ul class="pills"><li v-for="a in executionLab.audience" :key="a">{{ a }}</li></ul>
          </div>
        </div>

        <figure v-reveal class="waterfall" aria-label="Concept: execution timeline of a curl command, sixteen stages across user space, kernel and network">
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
    <section v-if="has('lab')" class="band light" aria-label="Execution Lab presentation modes">
      <div class="wrap">
        <div class="lab-modes">
          <p class="eyebrow">Presentation modes</p>
          <h2>Eight ways to read one execution.</h2>
          <ul class="mode-grid"><li v-for="(m, mi) in executionLab.modes" :key="m" v-reveal="mi % 4">{{ m }}</li></ul>
          <p class="fine">{{ executionLab.note }}</p>
        </div>
      </div>
    </section>

    <!-- ARCHITECTURE -->
    <section v-if="has('architecture')" id="architecture" class="band light" aria-labelledby="arch-h">
      <div class="wrap">
        <div v-if="!hideHead.includes('architecture')" v-reveal class="head">
          <p class="eyebrow">Architecture</p>
          <h2 id="arch-h">From kernel event to explained insight.</h2>
        </div>
        <div v-else-if="altHeads.architecture" v-reveal class="head"><p class="eyebrow">{{ altHeads.architecture[0] }}</p><h2>{{ altHeads.architecture[1] }}</h2></div>
        <div v-reveal><FlowDiagram /></div>
        <ol class="sr-only" aria-label="NexPerf data flow, in order">
          <li v-for="(f, i) in architecture.flow" :key="f">
            {{ i + 1 }}. {{ f }}
          </li>
        </ol>
        <p class="fine">Concept. Every stage is a NexPerf component with one clearly defined responsibility.</p>
      </div>
    </section>
    <section v-if="has('architecture')" class="band" aria-labelledby="split-h">
      <div class="wrap">
        <div v-reveal class="head">
          <p class="eyebrow">What changes per OS</p>
          <h2 id="split-h">Native at the edges. <span class="grad">Shared at the core.</span></h2>
        </div>
        <div class="arch-cols">
          <article v-reveal class="card">
            <h3><Terminal :size="18" aria-hidden="true" /> OS-specific</h3>
            <ul class="tags"><li v-for="x in architecture.osSpecific" :key="x">{{ x }}</li></ul>
          </article>
          <article v-reveal class="card">
            <h3><Layers :size="18" aria-hidden="true" /> Platform-independent</h3>
            <ul class="tags"><li v-for="x in architecture.independent" :key="x">{{ x }}</li></ul>
          </article>
        </div>
        <p class="fine">{{ architecture.note }}</p>
      </div>
    </section>

    <!-- PLATFORMS -->
    <section v-if="has('platforms')" id="platforms" class="band" aria-labelledby="plat-h">
      <div class="wrap">
        <div v-reveal class="head center">
          <p class="eyebrow">Platform support</p>
          <h2 id="plat-h">Native instrumentation on Linux, Windows and macOS.</h2>
          <p class="lead">
            The agent exposes the capabilities each operating system supports. It does not promise identical
            visibility on every platform.
          </p>
        </div>
        <div class="os-grid">
          <article v-for="pl in platforms" :key="pl.name" v-reveal class="card os">
            <span class="os-badge">{{ pl.name }}</span>
            <ul class="checks"><li v-for="t in pl.tech" :key="t"><Check :size="15" aria-hidden="true" />{{ t }}</li></ul>
          </article>
        </div>
        <p class="fine center">
          macOS entitlement requirements and Windows driver signing, compatibility and stability are acknowledged;
          the agent reports the capabilities each platform actually supports.
        </p>
      </div>
    </section>

    <!-- TARGETS -->
    <section v-if="has('targets')" id="targets" class="band light" aria-labelledby="tgt-h">
      <div class="wrap">
        <div v-if="!hideHead.includes('targets')" v-reveal class="head">
          <p class="eyebrow">Benchmarks</p>
          <h2 id="tgt-h">Engineering targets</h2>
          <p class="lead">Aspirational targets, not achieved benchmarks. To be validated by NexPerf Bench.</p>
        </div>
        <div v-else-if="altHeads.targets" v-reveal class="head"><p class="eyebrow">{{ altHeads.targets[0] }}</p><h2>{{ altHeads.targets[1] }}</h2></div>
        <div v-reveal class="table-wrap">
          <table>
            <caption class="sr-only">Engineering targets: aspirational, not achieved benchmarks</caption>
            <thead><tr><th scope="col">Metric</th><th scope="col">Target</th><th scope="col">Status</th></tr></thead>
            <tbody>
              <tr v-for="[m, t] in targets" :key="m">
                <th scope="row">{{ m }}</th><td>{{ t }}</td><td><span class="status">Target</span></td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="fine">
          Compression ratios vary significantly by dataset, and comparisons against raw JSON alone are not
          sufficient to establish an advantage.
        </p>
      </div>
    </section>

    <!-- ROADMAP -->
    <section v-if="has('roadmap')" id="roadmap" class="band" aria-labelledby="road-h">
      <div class="wrap">
        <div v-if="!hideHead.includes('roadmap')" v-reveal class="head center">
          <p class="eyebrow">Roadmap</p>
          <h2 id="road-h">Six phases from foundations to commercial maturity.</h2>
        </div>
        <div v-else-if="altHeads.roadmap" v-reveal class="head center"><p class="eyebrow">{{ altHeads.roadmap[0] }}</p><h2>{{ altHeads.roadmap[1] }}</h2></div>
        <ol class="roadmap">
          <li v-reveal class="phase legacy">
            <span class="phase-no">v1</span>
            <div>
              <span class="phase-tag muted">{{ legacy.status }}</span>
              <h3>{{ legacy.title }}</h3>
              <ul class="tags"><li v-for="f in legacy.facts" :key="f">{{ f }}</li></ul>
            </div>
          </li>
          <li v-for="(ph, i) in phases" :key="ph.title" v-reveal class="phase" :class="{ current: i + 1 === config.currentPhase }"
              :aria-current="i + 1 === config.currentPhase ? 'step' : undefined">
            <span class="phase-no">{{ i + 1 }}</span>
            <div>
              <span v-if="i + 1 === config.currentPhase" class="phase-tag">Current phase</span>
              <h3>{{ ph.title }}</h3>
              <ul class="tags"><li v-for="x in ph.items" :key="x">{{ x }}</li></ul>
            </div>
          </li>
        </ol>
        <p class="fine center">{{ roadmapNote }}</p>
      </div>
    </section>

    <!-- SOLUTIONS / EDITIONS -->
    <section v-if="has('solutions')" id="editions" class="band light" aria-labelledby="ed-h">
      <div class="wrap">
        <div v-if="!hideHead.includes('solutions')" v-reveal class="head">
          <p class="eyebrow">Solutions</p>
          <h2 id="ed-h">Four product lines on shared infrastructure.</h2>
        </div>
        <div v-else-if="altHeads.solutions" v-reveal class="head"><p class="eyebrow">{{ altHeads.solutions[0] }}</p><h2>{{ altHeads.solutions[1] }}</h2></div>
        <div class="line-grid">
          <article v-for="([n, d], i) in productLines" :key="n" v-reveal="i" class="card line">
            <component :is="lineIcons[i]" :size="24" aria-hidden="true" />
            <h3>{{ n }}</h3>
            <p>{{ d }}</p>
          </article>
        </div>

        <div class="editions">
          <article v-for="(e, ei) in editions" :key="e.name" v-reveal="ei" class="edition">
            <h3>{{ e.name }}</h3>
            <p v-if="config.showPricing" class="price">{{ e.price }}</p>
            <p v-else>{{ e.note || ' ' }}</p>
          </article>
        </div>
        <p v-if="config.showPricing" class="fine">Illustrative, subject to change.</p>

      </div>
    </section>
    <section v-if="has('solutions')" class="band" aria-labelledby="who-h">
      <div class="wrap">
        <div v-reveal class="head">
          <p class="eyebrow">Who it’s for</p>
          <h2 id="who-h">From one laptop to <span class="grad">entire data centers.</span></h2>
        </div>
        <div class="split audience">
          <div>
            <h3>Deployment</h3>
            <ul class="pills on-light"><li v-for="d in deployment" :key="d">{{ d }}</li></ul>
            <h3>Audiences</h3>
            <ul class="pills on-light"><li v-for="a in audiences" :key="a">{{ a }}</li></ul>
          </div>
          <article v-reveal class="card">
            <h3>Personal edition</h3>
            <p class="fine">Future community and professional capabilities.</p>
            <ul class="checks two"><li v-for="x in personalEdition" :key="x"><Check :size="15" aria-hidden="true" />{{ x }}</li></ul>
          </article>
        </div>
      </div>
    </section>

    <!-- ENGINEERING -->
    <section v-if="has('engineering')" id="engineering" class="band" aria-labelledby="eng-h">
      <div class="wrap">
        <div v-reveal class="head">
          <p class="eyebrow">Technology</p>
          <h2 id="eng-h">The proposed <span class="grad">stack.</span></h2>
          <p class="lead">Rust where performance and memory safety matter most, proven databases where they don’t need reinventing.</p>
        </div>

        <div class="eng-stack">
          <article v-reveal class="card">
            <h3>Component · technology <span class="phase-tag muted">Proposed, not finalized</span></h3>
            <dl class="stack">
              <template v-for="[c, t] in stack" :key="c"><dt>{{ c }}</dt><dd>{{ t }}</dd></template>
            </dl>
          </article>
        </div>

      </div>
    </section>
    <section v-if="has('engineering')" class="band light" aria-labelledby="wf-h">
      <div class="wrap">
        <div v-reveal class="head">
          <p class="eyebrow">Development workflow</p>
          <h2 id="wf-h">Twelve steps. <span class="grad">Every change.</span></h2>
        </div>
        <ol class="workflow">
          <li v-for="(w, i) in workflow" :key="w" v-reveal="i % 6"><span>{{ String(i + 1).padStart(2, '0') }}</span>{{ w }}</li>
        </ol>

        <div v-reveal class="adr card">
          <div>
            <h3>Architecture Decision Records</h3>
            <p class="fine">Every significant decision is written down.</p>
          </div>
          <ul class="tags"><li v-for="x in adrFields" :key="x">{{ x }}</li></ul>
        </div>
      </div>
    </section>
    <section v-if="has('engineering')" class="band" aria-labelledby="pr-h">
      <div class="wrap">
        <div v-reveal class="head">
          <p class="eyebrow">Engineering principles</p>
          <h2 id="pr-h">Rules the codebase <span class="grad">doesn’t break.</span></h2>
        </div>
        <ul class="principle-grid">
          <li v-for="(x, xi) in principles" :key="x" v-reveal="xi % 3"><ShieldCheck :size="17" aria-hidden="true" />{{ x }}</li>
        </ul>

      </div>
    </section>

    <!-- EXPLORE -->
    <section v-if="has('explore')" class="band light" aria-labelledby="explore-h">
      <div class="wrap">
        <div v-reveal class="head center">
          <p class="eyebrow">Explore NexPerf</p>
          <h2 id="explore-h">Everything behind the platform.</h2>
        </div>
        <div class="explore-grid">
          <a v-for="e in explore" :key="e.href" class="explore-card" :href="e.href">
            <div class="explore-art"><PageIllustration :variant="e.variant" /></div>
            <div class="explore-copy">
              <h3>{{ e.title }}</h3>
              <p>{{ e.text }}</p>
              <span class="more">{{ e.cta }} <ArrowRight :size="15" aria-hidden="true" /></span>
            </div>
          </a>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section v-if="has('cta')" class="cta dark">
      <div class="wrap cta-inner">
        <div>
          <h2>Follow the rebuild.</h2>
          <p class="lead">{{ hero.tagline }}</p>
        </div>
        <div class="hero-actions">
          <a class="btn primary" :href="config.githubUrl" target="_blank" rel="noreferrer"><GithubMark /> View on GitHub</a>
          <a v-if="config.waitlistUrl" class="btn ghost" :href="config.waitlistUrl">Join the waitlist</a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import GithubMark from './GithubMark.vue'
import PageIllustration from './PageIllustration.vue'
import FlowDiagram from './FlowDiagram.vue'
import { productIcons } from '../icons.js'
import {
  Activity, ArrowRight, Binary, BrainCircuit, Check, Cpu, Database, Eye, FlaskConical, Gauge,
  Layers, LayoutDashboard, Menu, ScanSearch, Send, Shield, ShieldCheck, SlidersHorizontal,
  Sparkles, Terminal, Workflow, X, Zap,
} from '@lucide/vue'
import {
  config, hero, positioning, products, executionLab, architecture, platforms, targets, legacy,
  phases, roadmapNote, productLines, editions, deployment, audiences, personalEdition, stack,
  workflow, principles, adrFields,
} from '../data/nexperf.js'

const props = defineProps({ show: { type: Array, required: true }, hideEcoArt: { type: Boolean, default: false }, hideHead: { type: Array, default: () => [] } })
const altHeads = {
  ecosystem: ['All ten components', 'Use one, or run them all.'],
  architecture: ['Data flow', 'Every stage, in order.'],
  targets: ['The full list', 'What will be measured.'],
  roadmap: ['The six phases', 'What each phase delivers.'],
  solutions: ['Lines and editions', 'Four product lines. Four editions.'],
}
const has = (k) => props.show.includes(k)
const explore = [
  { href: '/products', variant: 'ecosystem', title: 'Products', text: 'Ten components, each usable on its own or as one ecosystem.', cta: 'Browse products' },
  { href: '/platform', variant: 'platform', title: 'Platform & architecture', text: 'From native kernel instrumentation to explained insight, on Linux, Windows and macOS.', cta: 'See the architecture' },
  { href: '/benchmarks', variant: 'benchmarks', title: 'Engineering targets', text: 'Aspirational targets, to be validated by NexPerf Bench.', cta: 'View targets' },
  { href: '/roadmap', variant: 'roadmap', title: 'Roadmap', text: 'Six phases from engineering foundations to commercial maturity.', cta: 'Follow the roadmap' },
  { href: '/solutions', variant: 'solutions', title: 'Solutions', text: 'Security, Data, Observe and Intelligence on shared infrastructure.', cta: 'Explore solutions' },
  { href: '/engineering', variant: 'engineering', title: 'Engineering', text: 'Specified, reviewed, tested and benchmarked before every merge.', cta: 'How it’s built' },
]
const pillarIcons = [Eye, Zap, Sparkles]
const pillarCopy = [
  'Native collectors on every endpoint capture processes, network, files, authentication and kernel activity where supported.',
  'Telemetry-aware encoding, compression and reliable transport keep more data while using fewer resources.',
  'Evidence-backed explanations that separate observed events from inferences, grounded in collected telemetry.',
]
const lineIcons = [Shield, Database, Gauge, BrainCircuit]


// Concept waterfall: lane colouring and illustrative bar positions (not measured data).
const kernel = new Set([1, 3, 4, 5, 6, 8, 12])
const network = new Set([7, 9, 10, 11, 13])
const laneOf = (i) => (network.has(i) ? 'net' : kernel.has(i) ? 'kernel' : 'user')
const barStyle = (i) => {
  const n = executionLab.steps.length
  const left = (i / n) * 88
  const width = network.has(i) ? 14 : 7
  return { left: `${left}%`, width: `${Math.min(width, 100 - left)}%` }
}

</script>
