<template>
  <!-- HERO -->
  <section class="h-hero">
    <TelemetryField />
    <div class="orb lime" style="width:46vw;height:46vw;left:-12vw;top:-10vw"></div>
    <div class="orb violet" style="width:40vw;height:40vw;right:-10vw;bottom:-14vw"></div>
    <div class="floor" aria-hidden="true"></div>
    <div class="wrap h-hero-inner">
      <a class="status" href="/roadmap">
        <span class="pulse"></span>
        In development · Phase {{ config.currentPhase }} of {{ phases.length }}
        <ArrowRight :size="14" aria-hidden="true" />
      </a>
      <div class="h-logo"><LogoMark animated /></div>
      <h1 class="h-title">
        <template v-for="(w, i) in titleWords" :key="i"><span class="word" :style="{ animationDelay: 0.15 + i * 0.08 + 's' }"><span :class="{ grad: i >= titleWords.length - 2 }">{{ w }}</span></span>{{ i < titleWords.length - 1 ? ' ' : '' }}</template>
      </h1>
      <p class="h-sub rise" style="animation-delay:.9s">{{ hero.statement }}</p>
      <p class="h-tag rise" style="animation-delay:1.05s">{{ hero.tagline }}</p>
      <div class="hero-actions center-row rise" style="animation-delay:1.2s">
        <a class="btn primary" :href="config.githubUrl" target="_blank" rel="noreferrer"><GithubMark /> Follow the build</a>
        <a class="btn ghost" href="/products">Explore the ecosystem <ArrowRight :size="17" aria-hidden="true" /></a>
      </div>
      <ul class="os-row rise" style="animation-delay:1.35s" aria-label="Supported platforms">
        <li v-for="p in platforms" :key="p.name">{{ p.name }}</li>
      </ul>
    </div>
    <div class="h-ticker"><Marquee :items="ticker" :speed="70" /></div>
  </section>

  <!-- MANIFESTO -->
  <section id="manifesto" class="band">
    <div class="wrap">
      <p class="eyebrow" v-reveal>Why NexPerf</p>
      <ScrollWords text="Not simply another system monitoring dashboard, log management application or AI wrapper." />
      <div class="manifesto-foot">
        <p class="lead" v-reveal>{{ positioning.origin }}</p>
        <a class="btn ghost" href="/platform" v-reveal="1">See the platform <ArrowRight :size="17" aria-hidden="true" /></a>
      </div>
    </div>
  </section>

  <!-- DIFFERENTIATORS -->
  <section class="band diff">
    <div class="wrap">
      <div class="head center">
        <p class="eyebrow" v-reveal>Three differentiators</p>
        <h2 v-reveal="1">Built to see deeper, <br /><span class="grad">store smarter, explain clearly.</span></h2>
      </div>
      <div class="diff-grid">
        <article v-for="(d, i) in hero.differentiators" :key="d" class="diff-card" v-reveal="i">
          <div class="diff-art" aria-hidden="true">
            <div v-if="i === 0" class="radar"><i></i><b v-for="n in 6" :key="n" :style="{ '--n': n }"></b></div>
            <div v-else-if="i === 1" class="squeeze-art">
              <span class="raw"><i v-for="n in 10" :key="n"></i></span>
              <ArrowRight :size="22" />
              <span class="packed"><i></i></span>
              <em>~10:1 · target</em>
            </div>
            <div v-else class="explain-art">
              <span class="t obs">observed</span><span class="t inf">inferred</span><span class="t gen">general</span>
            </div>
          </div>
          <span class="diff-no">0{{ i + 1 }}</span>
          <h3>{{ d }}</h3>
          <p>{{ diffCopy[i] }}</p>
        </article>
      </div>
    </div>
  </section>

  <!-- EXECUTION LAB TEASER -->
  <section class="band lab-tease">
    <div class="orb violet" style="width:50vw;height:50vw;left:-20vw;top:10%"></div>
    <div class="wrap split center-y">
      <div>
        <p class="eyebrow" v-reveal>NexPerf Execution Lab</p>
        <h2 v-reveal="1">See what happens when you <span class="grad">run a command.</span></h2>
        <p class="lead" v-reveal="2">Follow one command from the shell through process creation, system calls, DNS, TCP and TLS, then back out, on a timeline built from real collected telemetry.</p>
        <ul class="pills" v-reveal="3"><li v-for="a in executionLab.audience" :key="a">{{ a }}</li></ul>
        <a class="btn ghost" href="/products/execution-lab" v-reveal="4">Explore Execution Lab <ArrowRight :size="17" aria-hidden="true" /></a>
      </div>
      <div v-reveal="2"><TerminalDemo /></div>
    </div>
  </section>

  <!-- ECOSYSTEM ORBIT -->
  <section class="band eco">
    <div class="wrap">
      <div class="eco-split">
        <div>
          <p class="eyebrow" v-reveal>The ecosystem</p>
          <h2 v-reveal="1">Ten products. <br /><span class="grad">One system.</span></h2>
          <p class="lead" v-reveal="2">Modular like the Elastic stack. Every component has one clearly defined responsibility and can be used independently or as part of the whole ecosystem.</p>
          <div class="hero-actions" v-reveal="3"><a class="btn primary" href="/products">Browse all products <ArrowRight :size="17" aria-hidden="true" /></a></div>
          <p class="fine" v-reveal="4">Product names are provisional.</p>
        </div>
        <div v-reveal="2"><EcosystemOrbit /></div>
      </div>
    </div>
  </section>

  <!-- FLOW -->
  <section class="band">
    <div class="wrap">
      <div class="head">
        <p class="eyebrow" v-reveal>Architecture</p>
        <h2 v-reveal="1">From kernel event to <span class="grad">explained insight.</span></h2>
      </div>
      <div v-reveal="1"><FlowDiagram /></div>
      <div class="os-cards">
        <a v-for="(p, i) in platforms" :key="p.name" class="os-card" href="/platform" v-reveal="i">
          <span class="os-name">{{ p.name }}</span>
          <span class="more">{{ p.tech.length }} native technologies <ArrowRight :size="14" aria-hidden="true" /></span>
        </a>
      </div>
      <p class="fine">The agent exposes the capabilities each operating system supports. It does not promise identical visibility on every platform.</p>
    </div>
  </section>

  <!-- TARGETS -->
  <section class="band targets-tease">
    <div class="wrap">
      <div class="head">
        <p class="eyebrow" v-reveal>Engineering targets</p>
        <h2 v-reveal="1">Ambitious, and <span class="grad">measured.</span></h2>
        <p class="lead" v-reveal="2">Aspirational targets, not achieved benchmarks. To be validated by NexPerf Bench.</p>
      </div>
      <div class="big-targets">
        <div v-for="(t, i) in bigTargets" :key="t.k" class="bt" v-reveal="i">
          <span class="status">Target</span>
          <b>{{ t.v }}</b>
          <span>{{ t.k }}</span>
          <small>{{ t.n }}</small>
        </div>
      </div>
      <a class="btn ghost" href="/benchmarks" v-reveal>All engineering targets <ArrowRight :size="17" aria-hidden="true" /></a>
    </div>
  </section>

  <!-- ROADMAP PROGRESS -->
  <section class="band">
    <div class="wrap">
      <div class="head">
        <p class="eyebrow" v-reveal>Roadmap</p>
        <h2 v-reveal="1">Rebuilt from scratch. <br /><span class="grad">Phase by phase.</span></h2>
      </div>
      <ol class="progress" v-reveal="1">
        <li v-for="(p, i) in phases" :key="p.title" :class="{ now: i + 1 === config.currentPhase, past: i + 1 < config.currentPhase }">
          <span class="seg"><i></i></span>
          <b>Phase {{ i + 1 }}</b>
          <span>{{ p.title }}</span>
        </li>
      </ol>
      <p class="fine">{{ roadmapNote }}</p>
      <a class="btn ghost" href="/roadmap" v-reveal>See the full roadmap <ArrowRight :size="17" aria-hidden="true" /></a>
    </div>
  </section>

  <!-- CTA -->
  <section class="cta">
    <div class="orb lime" style="width:60vw;height:60vw;left:20vw;top:-10vw;opacity:.35"></div>
    <div class="wrap cta-inner">
      <div class="cta-logo" v-reveal><LogoMark animated /></div>
      <h2 v-reveal="1">Something deep is <span class="grad">being built.</span></h2>
      <p class="lead" v-reveal="2">{{ hero.tagline }}</p>
      <div class="hero-actions" v-reveal="3">
        <a class="btn primary" :href="config.githubUrl" target="_blank" rel="noreferrer"><GithubMark /> Watch on GitHub</a>
        <a v-if="config.waitlistUrl" class="btn ghost" :href="config.waitlistUrl">Join the waitlist</a>
        <a v-else class="btn ghost" href="/roadmap">Follow the roadmap</a>
      </div>
      <p class="fine" v-reveal="4">In development. No release date has been announced.</p>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { ArrowRight } from '@lucide/vue'
import TelemetryField from '../components/TelemetryField.vue'
import LogoMark from '../components/LogoMark.vue'
import GithubMark from '../components/GithubMark.vue'
import Marquee from '../components/Marquee.vue'
import ScrollWords from '../components/ScrollWords.vue'
import TerminalDemo from '../components/TerminalDemo.vue'
import EcosystemOrbit from '../components/EcosystemOrbit.vue'
import FlowDiagram from '../components/FlowDiagram.vue'
import { config, hero, positioning, products, executionLab, platforms, phases, roadmapNote } from '../data/nexperf.js'

const titleWords = 'See inside every system you run.'.split(' ')
const ticker = [
  'Process hierarchy reconstruction', 'eBPF', 'DNS activity monitoring', 'ETW', 'File integrity monitoring',
  'Endpoint Security Framework', 'Delta-of-delta encoding', 'Selective decompression', 'Mutual TLS',
  'Bloom filters', 'Process trees', 'Evidence-backed answers', 'MCP integration', 'Kernel activity visualization',
]
const diffCopy = [
  'Native collectors capture processes, network, DNS, files, authentication and, where supported, system calls and kernel activity.',
  'Telemetry-aware encoding, compression and reliable transport, so you retain more security telemetry on fewer resources.',
  'Answers that separate directly observed events from inferences and general explanations, with references to the underlying telemetry.',
]
const bigTargets = [
  { v: '~20–25 MB', k: 'Agent memory', n: 'under a defined baseline workload' },
  { v: '<1%', k: 'Agent CPU overhead', n: 'under a defined baseline workload' },
  { v: '~10:1', k: 'Telemetry compression', n: 'on suitable datasets' },
  { v: '~150–200 ms', k: 'Query latency', n: 'selected queries over 10M events' },
]
void products
</script>

<style scoped>
/* Hero */
.h-hero { position: relative; min-height: 100svh; display: grid; place-items: center; overflow: hidden; padding: calc(64px + 1.5vh) 0 calc(3.6rem + 2.5vh); isolation: isolate; }
.h-ticker { position: absolute; left: 0; right: 0; bottom: 0; z-index: 2; background: linear-gradient(transparent, rgba(5,5,7,.85) 40%); }
.h-ticker :deep(.marquee) { padding: clamp(.7rem, 2vh, 1.1rem) 0; border-bottom: 0; }
.h-hero::after { content: ""; position: absolute; inset: auto 0 0; height: 30%; background: linear-gradient(transparent, var(--bg)); z-index: 0; pointer-events: none; }
.h-hero-inner { position: relative; z-index: 1; display: grid; justify-items: center; text-align: center; }
.status { display: inline-flex; align-items: center; gap: .6rem; padding: .45rem .95rem .45rem .75rem; border-radius: 999px; border: 1px solid rgba(212,255,63,.35); background: rgba(212,255,63,.06); color: var(--lime); font-family: var(--mono); font-size: .76rem; text-transform: uppercase; letter-spacing: .1em; text-decoration: none; backdrop-filter: blur(10px); animation: rise .8s var(--ease) both; }
.status:hover { background: rgba(212,255,63,.12); }
.pulse { position: relative; width: .55rem; height: .55rem; border-radius: 50%; background: var(--lime); }
.pulse::after { content: ""; position: absolute; inset: 0; border-radius: 50%; background: var(--lime); animation: pulse 1.8s ease-out infinite; }
@keyframes pulse { to { transform: scale(3.2); opacity: 0; } }
.h-logo { width: clamp(52px, 9vh, 100px); margin: clamp(1rem, 3.4vh, 2.2rem) 0 clamp(.8rem, 2.6vh, 1.6rem); filter: drop-shadow(0 0 40px rgba(212,255,63,.5)); animation: rise 1s var(--ease) .1s both; }
.h-logo :deep(svg) { width: 100%; height: auto; }
.h-title { max-width: 14ch; font-size: clamp(2.4rem, min(8.2vw, 9.8vh), 7rem); line-height: .96; letter-spacing: -.055em; font-weight: 700; margin-bottom: clamp(.8rem, 2.8vh, 1.6rem); }
.word { display: inline-block; overflow: hidden; vertical-align: top; padding: .16em .04em .22em; margin: -.16em -.04em -.22em; }
.word > span { display: inline-block; padding-bottom: .22em; margin-bottom: -.22em; animation: wordup 1s var(--ease) both; animation-delay: inherit; }
@keyframes wordup { from { transform: translateY(105%); } }
.h-sub { max-width: 46rem; color: var(--text-2); font-size: clamp(.95rem, 1.9vh, 1.12rem); line-height: 1.6; margin-bottom: clamp(.5rem, 1.6vh, 1rem); }
.h-tag { font-family: var(--display); font-weight: 500; font-size: clamp(1.02rem, 2.3vh, 1.35rem); letter-spacing: -.02em; max-width: 40rem; margin: 0; }
.rise { animation: rise 1s var(--ease) both; }
@keyframes rise { from { opacity: 0; transform: translateY(20px); } }
.center-row { display: flex; flex-wrap: wrap; justify-content: center; gap: .8rem; margin-top: clamp(1rem, 3.4vh, 2rem); }
.os-row { display: flex; gap: .6rem; margin-top: clamp(1rem, 3vh, 2.2rem); }
.os-row li { padding: .4rem .95rem; border-radius: 999px; border: 1px solid var(--line-2); font-family: var(--mono); font-size: .78rem; color: var(--text-2); background: rgba(5,5,7,.5); backdrop-filter: blur(8px); }
.scroll-cue { position: absolute; bottom: 1.6rem; left: 50%; translate: -50% 0; z-index: 2; width: 26px; height: 42px; border-radius: 14px; border: 1px solid var(--line-2); }
.scroll-cue span { position: absolute; left: 50%; top: 8px; width: 3px; height: 8px; margin-left: -1.5px; border-radius: 2px; background: var(--lime); animation: cue 1.8s ease-in-out infinite; }
@keyframes cue { 60% { transform: translateY(14px); opacity: 0; } 61% { transform: none; opacity: 0; } }

/* Hero depth */
.floor { position: absolute; left: -25%; right: -25%; bottom: -8%; height: 55%; z-index: 0; pointer-events: none;
  background-image: linear-gradient(rgba(212,255,63,.18) 1px, transparent 1px), linear-gradient(90deg, rgba(212,255,63,.18) 1px, transparent 1px);
  background-size: 64px 64px; transform: perspective(520px) rotateX(64deg); transform-origin: 50% 100%;
  mask-image: linear-gradient(180deg, transparent, #000 45%, #000 70%, transparent); opacity: .45; }
@keyframes floor { to { background-position: 0 64px, 0 0; } }

/* Manifesto */
.manifesto-foot { display: grid; grid-template-columns: 1fr auto; gap: 2rem; align-items: end; margin-top: clamp(1.5rem, 5vh, 3.5rem); padding-top: clamp(1.2rem, 3.6vh, 2.5rem); border-top: 1px solid var(--line); }
.manifesto-foot .lead { margin: 0; }

/* Differentiators */
.diff-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.1rem; }
.diff-card { --mx: 50%; --my: 50%; position: relative; padding: 1.75rem; border-radius: 24px; border: 1px solid var(--line); background: var(--surface); overflow: hidden; isolation: isolate; transition: border-color .4s, transform .5s var(--ease); }
.diff-card:hover { border-color: rgba(212,255,63,.35); transform: translateY(-4px); }
.diff-card:hover::before { opacity: 1; }
.diff-card p { color: var(--text-2); margin: 0; font-size: clamp(.88rem, 1.8vh, .98rem); }
.diff-no { font-family: var(--mono); font-size: .76rem; color: var(--lime); }
.diff-card h3 { font-size: clamp(1.15rem, 2.8vh, 1.5rem); margin: .5rem 0 .6rem; }
.diff-art { height: clamp(110px, 19vh, 190px); margin: -1.75rem -1.75rem 1.5rem; border-bottom: 1px solid var(--line); background: radial-gradient(circle at 50% 50%, rgba(212,255,63,.06), transparent 70%), var(--bg-2); display: grid; place-items: center; overflow: hidden; }
.radar { position: relative; width: 150px; height: 150px; border-radius: 50%; border: 1px solid rgba(212,255,63,.25); background: repeating-radial-gradient(circle, transparent 0 24px, rgba(212,255,63,.12) 24px 25px); }
.radar i { position: absolute; inset: 0; border-radius: 50%; background: conic-gradient(from 0deg, rgba(212,255,63,.5), transparent 25%); animation: spin 3s linear infinite; }
.radar b { position: absolute; width: 6px; height: 6px; border-radius: 50%; background: var(--lime); box-shadow: 0 0 10px var(--lime); left: calc(20% + var(--n) * 10%); top: calc(70% - var(--n) * 9% + (var(--n) * 7%) * (var(--n) / 6)); animation: blip 3s ease-in-out infinite; animation-delay: calc(var(--n) * .5s); }
@keyframes spin { to { transform: rotate(360deg); } }
@keyframes blip { 0%, 100% { opacity: .1; } 10% { opacity: 1; } }
.squeeze-art { display: flex; align-items: center; gap: 1.1rem; color: var(--text-3); position: relative; }
.raw { display: grid; grid-template-columns: repeat(5, 14px); gap: 4px; }
.raw i { height: 14px; border-radius: 3px; background: rgba(255,255,255,.12); animation: rawp 3s ease-in-out infinite; }
.raw i:nth-child(3n) { animation-delay: .4s; } .raw i:nth-child(2n) { animation-delay: .8s; }
@keyframes rawp { 50% { background: rgba(139,92,246,.5); } }
.packed { width: 30px; height: 30px; border-radius: 6px; border: 1px solid var(--lime); display: grid; place-items: center; box-shadow: 0 0 30px rgba(212,255,63,.4); }
.packed i { width: 12px; height: 12px; border-radius: 3px; background: var(--lime); animation: blip 1.6s ease-in-out infinite; }
.squeeze-art em { position: absolute; bottom: -2.2rem; left: 50%; translate: -50% 0; white-space: nowrap; font-style: normal; font-family: var(--mono); font-size: .7rem; color: var(--orange); text-transform: uppercase; letter-spacing: .1em; }
.explain-art { display: grid; gap: .55rem; }
.explain-art .t { font-family: var(--mono); font-size: .74rem; text-transform: uppercase; letter-spacing: .12em; padding: .45rem 1rem; border-radius: 999px; text-align: center; animation: tag 3.6s ease-in-out infinite; }
.t.obs { color: var(--lime); border: 1px solid rgba(212,255,63,.4); } .t.inf { color: var(--violet-2); border: 1px solid rgba(139,92,246,.45); animation-delay: 1.2s; } .t.gen { color: var(--cyan); border: 1px solid rgba(34,211,238,.4); animation-delay: 2.4s; }
@keyframes tag { 0%, 100% { opacity: .35; transform: scale(.96); } 15%, 30% { opacity: 1; transform: none; background: rgba(255,255,255,.04); } }

/* Lab teaser */
.lab-tease { overflow: hidden; }
.center-y { align-items: center; }

/* Ecosystem */
.eco-split { display: grid; grid-template-columns: .85fr 1.15fr; gap: clamp(2rem, 5vw, 5rem); align-items: center; }

/* OS cards */
.os-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-top: clamp(.8rem, 2.4vh, 1.4rem); }
.os-card { display: flex; flex-direction: column; gap: .75rem; padding: clamp(1rem, 2.4vh, 1.5rem); border-radius: 22px; border: 1px solid var(--line); background: var(--surface); text-decoration: none; transition: border-color .4s, transform .5s var(--ease); }
.os-card:hover { border-color: rgba(212,255,63,.4); transform: translateY(-4px); }
.os-name { font-family: var(--display); font-size: clamp(1.4rem, 3.2vh, 1.9rem); font-weight: 700; letter-spacing: -.04em; }
.os-card ul { display: flex; flex-wrap: wrap; gap: .4rem; flex: 1; }
.os-card li { padding: .3rem .65rem; border-radius: 8px; background: rgba(255,255,255,.04); border: 1px solid var(--line); font-family: var(--mono); font-size: .74rem; color: var(--text-2); }

/* Targets */
.big-targets { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1px; background: var(--line); border: 1px solid var(--line); border-radius: 24px; overflow: hidden; margin-bottom: clamp(1.2rem, 4vh, 2.5rem); }
.bt { display: flex; flex-direction: column; gap: .4rem; padding: clamp(1.2rem, 3.6vh, 2.2rem) 1.6rem; background: var(--bg-2); }
.bt .status { align-self: flex-start; margin-bottom: 1rem; }
.bt b { font-family: var(--display); font-size: clamp(1.8rem, 2.8vw, 2.8rem); font-weight: 700; letter-spacing: -.05em; line-height: 1.1; white-space: nowrap; padding-bottom: .06em; background: linear-gradient(180deg, #fff, #8a8a94); -webkit-background-clip: text; background-clip: text; color: transparent; }
.bt span:not(.status) { font-family: var(--display); font-weight: 600; font-size: 1.05rem; }
.bt small { color: var(--text-3); font-family: var(--mono); font-size: .76rem; }

/* Progress */
.progress { display: grid; grid-template-columns: repeat(6, 1fr); gap: .7rem; margin-bottom: clamp(1rem, 3vh, 2rem); }
.progress li { display: flex; flex-direction: column; gap: .35rem; }
.seg { height: 6px; border-radius: 6px; background: rgba(255,255,255,.08); overflow: hidden; margin-bottom: .8rem; }
.seg i { display: block; height: 100%; width: 0; background: var(--lime); }
.progress .past .seg i { width: 100%; }
.progress .now .seg i { width: 35%; box-shadow: 0 0 16px var(--lime); animation: load 2.6s ease-in-out infinite alternate; }
@keyframes load { from { width: 12%; } to { width: 42%; } }
.progress b { font-family: var(--mono); font-weight: 500; font-size: .72rem; color: var(--text-3); text-transform: uppercase; letter-spacing: .1em; }
.progress .now b { color: var(--lime); }
.progress span:not(.seg) { font-family: var(--display); font-weight: 600; font-size: 1.02rem; letter-spacing: -.01em; }
.progress li:not(.now):not(.past) span:not(.seg) { color: var(--text-2); }

/* CTA */
.cta-logo { width: clamp(56px, 9vh, 84px); margin: 0 auto clamp(1rem, 3.4vh, 2rem); filter: drop-shadow(0 0 40px rgba(212,255,63,.55)); }
.cta-logo :deep(svg) { width: 100%; height: auto; }

@media (max-width: 1100px) {
  .diff-grid, .os-cards { grid-template-columns: 1fr; }
  .eco-split { grid-template-columns: 1fr; }
  .big-targets { grid-template-columns: repeat(2, 1fr); }
  .progress { grid-template-columns: repeat(3, 1fr); row-gap: 1.6rem; }
}
@media (max-width: 720px) {
  .manifesto-foot { grid-template-columns: 1fr; }
  .big-targets { grid-template-columns: 1fr; }
  .progress { grid-template-columns: 1fr 1fr; }
  .os-row { flex-wrap: wrap; justify-content: center; }
}
</style>
