<template>
  <svg class="illus" :class="variant" viewBox="0 0 520 400" role="img" :aria-label="labels[variant]">
    <defs>
      <radialGradient :id="`${u}-glow`"><stop offset="0" stop-color="#d4ff3f" stop-opacity=".16" /><stop offset="1" stop-color="#d4ff3f" stop-opacity="0" /></radialGradient>
      <radialGradient :id="`${u}-dot`"><stop offset="0" stop-color="#fff" /><stop offset=".35" stop-color="#d4ff3f" /><stop offset="1" stop-color="#d4ff3f" stop-opacity="0" /></radialGradient>
      <linearGradient :id="`${u}-lv`" x1="0" x2="1"><stop offset="0" stop-color="#d4ff3f" /><stop offset="1" stop-color="#8b5cf6" /></linearGradient>
      <linearGradient :id="`${u}-bar`" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#8b5cf6" stop-opacity=".35" /><stop offset="1" stop-color="#d4ff3f" /></linearGradient>
    </defs>
    <ellipse cx="260" cy="200" rx="250" ry="190" :fill="`url(#${u}-glow)`" />

    <!-- ECOSYSTEM: ten components around one core, events flowing inward -->
    <g v-if="variant === 'ecosystem'">
      <circle cx="260" cy="200" r="160" class="ring dash spin-slow" />
      <circle cx="260" cy="200" r="104" class="ring" />
      <g v-for="(n, i) in 10" :key="i">
        <line :x1="260 + 70 * cs(i)" :y1="200 + 70 * sn(i)" :x2="260 + 144 * cs(i)" :y2="200 + 144 * sn(i)" class="spoke" />
        <circle r="9" :fill="`url(#${u}-dot)`"><animateMotion dur="2.6s" :begin="`${-i * 0.29}s`" repeatCount="indefinite" :path="`M${260 + 144 * cs(i)} ${200 + 144 * sn(i)} L${260 + 70 * cs(i)} ${200 + 70 * sn(i)}`" /></circle>
        <rect :x="260 + 160 * cs(i) - 15" :y="200 + 160 * sn(i) - 15" width="30" height="30" rx="9" class="node" :style="{ animationDelay: i * 0.4 + 's' }" />
      </g>
      <circle cx="260" cy="200" r="62" class="core" />
      <g transform="translate(225 165) scale(.7)"><path v-for="(d, i) in blades" :key="i" :d="d" fill="#d4ff3f" :opacity="1 - (i % 3) * .15" stroke="#050507" stroke-width="2.4" /><circle cx="50" cy="50" r="5" fill="#8b5cf6" /></g>
    </g>

    <!-- PLATFORM: an event climbs the stack, each layer lights as it passes -->
    <g v-else-if="variant === 'platform'">
      <line x1="180" y1="356" x2="180" y2="96" class="spine" />
      <g v-for="(l, i) in layers" :key="l.name" :transform="`translate(0 ${-i * 48})`">
        <g class="slab" :style="{ '--c': l.c, animationDelay: i * 0.45 + 's' }">
          <path d="M180 318 L320 350 L180 382 L40 350 Z" class="top" />
          <path d="M40 350 L180 382 L180 390 L40 358 Z M320 350 L180 382 L180 390 L320 358 Z" class="side" />
        </g>
        <line x1="322" y1="350" x2="362" y2="350" class="spoke" />
        <text x="370" y="354" class="lbl" :style="{ '--c': l.c, animationDelay: i * 0.45 + 's' }">{{ l.name }}</text>
      </g>
      <circle r="10" :fill="`url(#${u}-dot)`"><animateMotion dur="2.7s" repeatCount="indefinite" path="M180 366 L180 96" /><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.9;1" dur="2.7s" repeatCount="indefinite" /></circle>
    </g>

    <!-- BENCHMARKS: a latency distribution assembling, with target markers -->
    <g v-else-if="variant === 'benchmarks'">
      <line x1="60" y1="300" x2="470" y2="300" class="axis" />
      <rect v-for="(h, i) in hist" :key="i" :x="66 + i * 16" :y="300 - h" width="11" :height="h" rx="2" :fill="`url(#${u}-bar)`" class="bar" :style="{ animationDelay: i * 0.05 + 's', transformOrigin: `${71 + i * 16}px 300px` }" />
      <g v-for="m in marks" :key="m.k">
        <line :x1="m.x" y1="70" :x2="m.x" y2="300" class="mark" />
        <rect :x="m.x - 26" y="48" width="52" height="22" rx="11" class="pill" />
        <text :x="m.x" y="63" class="lbl-c">{{ m.k }}</text>
      </g>
      <path :d="curve" class="curve" pathLength="100" />
      <text x="60" y="334" class="cap">latency →</text>
      <text x="470" y="334" class="cap end">targets · not yet measured</text>
    </g>

    <!-- ROADMAP: route drawn from v1 to the current phase, future phases dashed -->
    <g v-else-if="variant === 'roadmap'">
      <path :d="roadD" class="road" />
      <path :d="doneD" class="road-done" pathLength="100" :stroke="`url(#${u}-lv)`" />
      <circle r="9" :fill="`url(#${u}-dot)`"><animateMotion dur="2.4s" repeatCount="indefinite" :path="doneD" /></circle>
      <g v-for="(p, i) in roadPts" :key="i" class="stop" :style="{ animationDelay: i * 0.18 + 's' }">
        <circle v-if="i === current" :cx="p[0]" :cy="p[1]" r="22" class="beacon" />
        <circle :cx="p[0]" :cy="p[1]" :r="i === current ? 20 : 15" :class="i === 0 ? 'legacy' : i === current ? 'now' : i < current ? 'done' : 'todo'" />
        <text :x="p[0]" :y="p[1] + 4.5" class="lbl-c" :class="{ dark: i === current }">{{ i === 0 ? 'v1' : i }}</text>
        <text :x="p[0]" :y="p[1] + (i % 2 ? -30 : 38)" class="cap mid" :class="{ hot: i === current }">{{ i === 0 ? 'legacy' : i === current ? 'now' : 'phase ' + i }}</text>
      </g>
    </g>

    <!-- SOLUTIONS: four product lines drawing from one shared base -->
    <g v-else-if="variant === 'solutions'">
      <rect x="40" y="300" width="440" height="52" rx="14" class="base" />
      <text x="260" y="331" class="cap mid">shared agent · codec · transport · engine</text>
      <g v-for="(s, i) in sols" :key="s.n">
        <line :x1="95 + i * 110" y1="300" :x2="95 + i * 110" y2="226" class="spoke dashed" />
        <circle r="7" :fill="s.c"><animateMotion dur="1.8s" :begin="`${-i * 0.45}s`" repeatCount="indefinite" :path="`M${95 + i * 110} 300 L${95 + i * 110} 226`" /><animate attributeName="opacity" values="0;1;0" dur="1.8s" :begin="`${-i * 0.45}s`" repeatCount="indefinite" /></circle>
        <rect :x="45 + i * 110" y="86" width="100" height="140" rx="16" class="card" />
        <rect :x="57 + i * 110" y="86" width="76" height="3" rx="1.5" :fill="s.c" />
        <text :x="95 + i * 110" y="116" class="lbl-c">{{ s.n }}</text>
        <rect v-for="b in 4" :key="b" :x="60 + i * 110 + (b - 1) * 18" y="140" width="12" height="70" rx="3" :fill="s.c" class="mini" :style="{ animationDelay: (i * 0.3 + b * 0.17) + 's', transformOrigin: `${66 + i * 110 + (b - 1) * 18}px 210px` }" />
      </g>
    </g>

    <!-- ENGINEERING: each step lights in turn as the token passes; check lands at the end -->
    <g v-else-if="variant === 'engineering'">
      <circle cx="260" cy="200" r="132" class="ring" />
      <circle cx="260" cy="200" r="132" class="ring-run" :stroke="`url(#${u}-lv)`" pathLength="100" />
      <circle r="11" :fill="`url(#${u}-dot)`"><animateMotion dur="6s" repeatCount="indefinite" path="M260 68 a132 132 0 1 1 -0.1 0" /></circle>
      <g v-for="(s, i) in loop" :key="s" class="step" :style="{ animationDelay: i + 's' }">
        <circle :cx="ex(i)" :cy="ey(i)" r="33" />
        <text :x="ex(i)" :y="ey(i) + 4" class="lbl-c sm">{{ s }}</text>
      </g>
      <circle cx="260" cy="200" r="56" class="check-bg" />
      <path d="M234 200l17 17 32-34" class="check" pathLength="100" />
    </g>
  </svg>
</template>

<script setup>
import { config } from '../data/nexperf.js'

defineProps({ variant: { type: String, required: true } })
const u = `pi${Math.random().toString(36).slice(2, 7)}`

const labels = {
  ecosystem: 'Illustration: ten NexPerf components feeding events into a shared core',
  platform: 'Illustration: an event rising through the layers from the kernel up to Studio, Console and AI',
  benchmarks: 'Illustration: a latency distribution with P50, P95 and P99 target markers, not yet measured',
  roadmap: 'Illustration: a route from the v1 legacy app through six roadmap phases',
  solutions: 'Illustration: four product lines drawing from shared infrastructure',
  engineering: 'Illustration: a verification loop from specification to documented decision',
}
const cs = (i) => Math.cos((i / 10) * Math.PI * 2 - Math.PI / 2)
const sn = (i) => Math.sin((i / 10) * Math.PI * 2 - Math.PI / 2)
const pt = (r, a) => [50 + r * Math.cos((a * Math.PI) / 180), 50 + r * Math.sin((a * Math.PI) / 180)]
const blades = Array.from({ length: 6 }, (_, k) => {
  const a0 = 60 * k - 90, a1 = a0 + 60
  const P = [pt(42, a0), pt(42, a1), pt(15, a1 + 28), pt(15, a0 + 28)]
  return 'M' + P.map((q) => q.map((v) => v.toFixed(2)).join(' ')).join('L') + 'Z'
})
const layers = [
  { name: 'Kernel & OS', c: '#ff8a4c' }, { name: 'Native collectors', c: '#ffb35c' },
  { name: 'Agent · codec', c: '#22d3ee' }, { name: 'Transport', c: '#7ee6a0' },
  { name: 'Pipeline · engine', c: '#b79cff' }, { name: 'Studio · Console · AI', c: '#d4ff3f' },
]
const hist = Array.from({ length: 25 }, (_, i) => {
  const x = (i + 1) / 6
  return Math.round(Math.min(200, Math.max(4, (190 * Math.exp(-((Math.log(x) - 0.25) ** 2) / 0.5)) / x)))
})
const marks = [{ k: 'P50', x: 66 + 7 * 16 + 5 }, { k: 'P95', x: 66 + 15 * 16 + 5 }, { k: 'P99', x: 66 + 21 * 16 + 5 }]
const curve = 'M' + hist.map((h, i) => `${71 + i * 16} ${300 - h - 8}`).join(' L')
const roadPts = [[50, 330], [125, 268], [205, 296], [270, 218], [345, 196], [395, 126], [465, 76]]
const roadD = roadPts.map((p, i) => (i ? `L${p[0]} ${p[1]}` : `M${p[0]} ${p[1]}`)).join(' ')
const current = config.currentPhase
const doneD = roadPts.slice(0, current + 1).map((p, i) => (i ? `L${p[0]} ${p[1]}` : `M${p[0]} ${p[1]}`)).join(' ')
const sols = [{ n: 'Security', c: '#ff5c8a' }, { n: 'Data', c: '#22d3ee' }, { n: 'Observe', c: '#d4ff3f' }, { n: 'Intelligence', c: '#8b5cf6' }]
const loop = ['Spec', 'Build', 'Review', 'Test', 'Bench', 'Document']
const ex = (i) => 260 + 132 * Math.cos((i / loop.length) * 2 * Math.PI - Math.PI / 2)
const ey = (i) => 200 + 132 * Math.sin((i / loop.length) * 2 * Math.PI - Math.PI / 2)
</script>

<style scoped>
.illus { width: 100%; height: auto; overflow: visible; }
text { font-family: var(--display); }
.ring { fill: none; stroke: rgba(255,255,255,.09); stroke-width: 1.2; }
.ring.dash { stroke-dasharray: 3 7; }
.spoke { stroke: rgba(255,255,255,.1); stroke-width: 1.2; }
.spoke.dashed { stroke-dasharray: 3 4; }
.lbl-c { fill: #f4f3ee; font-size: 13px; font-weight: 600; text-anchor: middle; }
.lbl-c.sm { font-size: 12px; } .lbl-c.dark { fill: #050507; font-weight: 700; }
.cap { fill: #70707c; font: 500 11px var(--mono); letter-spacing: .08em; text-transform: uppercase; }
.cap.end { text-anchor: end; fill: #d4ff3f; } .cap.mid { text-anchor: middle; } .cap.hot { fill: #d4ff3f; }
.spin-slow { transform-origin: 260px 200px; animation: rot 90s linear infinite; }
@keyframes rot { to { transform: rotate(360deg); } }

/* ecosystem */
.node { fill: #0c0c11; stroke: rgba(212,255,63,.5); stroke-width: 1.4; animation: nodeOn 4s ease-in-out infinite; }
@keyframes nodeOn { 0%, 100% { fill: #0c0c11; } 10% { fill: #d4ff3f; } 25% { fill: #0c0c11; } }
.core { fill: #0c0c11; stroke: rgba(212,255,63,.35); stroke-width: 1.4; animation: corePulse 2.6s ease-in-out infinite; }
@keyframes corePulse { 50% { stroke: rgba(212,255,63,.9); stroke-width: 2.4; } }

/* platform */
.spine { stroke: rgba(255,255,255,.12); stroke-dasharray: 2 5; }
.slab .top { fill: var(--c); stroke: var(--c); stroke-width: 1.3; animation: slabFill 2.7s ease-in-out infinite; animation-delay: inherit; }
.slab .side { fill: var(--c); fill-opacity: .3; }
.slab { animation: slabLit 2.7s ease-in-out infinite; }
@keyframes slabLit { 0%, 100% { opacity: .6; } 10% { opacity: 1; } 30% { opacity: .6; } }
@keyframes slabFill { 0%, 100% { fill-opacity: .08; } 10% { fill-opacity: .5; } 30% { fill-opacity: .08; } }
.lbl { fill: #a6a6b0; font: 500 13px var(--mono); animation: lblLit 2.7s ease-in-out infinite; }
@keyframes lblLit { 0%, 100% { fill: #a6a6b0; } 10% { fill: var(--c); } 30% { fill: #a6a6b0; } }

/* benchmarks */
.axis { stroke: rgba(255,255,255,.2); }
.bar { animation: grow 4.5s var(--ease) infinite; }
@keyframes grow { 0% { transform: scaleY(0); } 35%, 85% { transform: scaleY(1); opacity: 1; } 100% { transform: scaleY(1); opacity: 0; } }
.mark { stroke: rgba(212,255,63,.6); stroke-dasharray: 4 4; }
.pill { fill: #050507; stroke: rgba(212,255,63,.6); }
.curve { fill: none; stroke: #f4f3ee; stroke-width: 1.5; stroke-dasharray: 100; animation: draw 4.5s var(--ease) infinite; opacity: .7; }
@keyframes draw { 0%, 10% { stroke-dashoffset: 100; opacity: .7; } 45%, 85% { stroke-dashoffset: 0; opacity: .7; } 100% { stroke-dashoffset: 0; opacity: 0; } }

/* roadmap */
.road { fill: none; stroke: rgba(255,255,255,.16); stroke-width: 2; stroke-dasharray: 2 7; stroke-linecap: round; }
.road-done { fill: none; stroke-width: 3; stroke-linecap: round; stroke-dasharray: 100; animation: draw 2.4s var(--ease) infinite; }
.stop { animation: pop .6s var(--ease) both; }
@keyframes pop { from { opacity: 0; transform: translateY(8px); } }
.legacy { fill: #0c0c11; stroke: #70707c; stroke-dasharray: 3 3; stroke-width: 1.5; }
.done { fill: #15151d; stroke: #d4ff3f; stroke-width: 1.5; }
.todo { fill: #0c0c11; stroke: rgba(255,255,255,.22); stroke-width: 1.5; }
.now { fill: #d4ff3f; }
.beacon { fill: none; stroke: #d4ff3f; stroke-width: 1.5; transform-box: fill-box; transform-origin: center; animation: ping 2s ease-out infinite; }
@keyframes ping { from { transform: scale(.9); opacity: 1; } to { transform: scale(1.9); opacity: 0; } }

/* solutions */
.base { fill: #0c0c11; stroke: rgba(212,255,63,.35); }
.card { fill: #0c0c11; stroke: rgba(255,255,255,.12); }
.mini { opacity: .55; animation: mini 2.4s ease-in-out infinite; }
@keyframes mini { 0%, 100% { transform: scaleY(.3); } 50% { transform: scaleY(1); } }

/* engineering */
.step circle { fill: #0c0c11; stroke: rgba(255,255,255,.18); stroke-width: 1.5; animation: stepOn 6s linear infinite; animation-delay: inherit; }
@keyframes stepOn { 0%, 16% { fill: rgba(212,255,63,.2); stroke: #d4ff3f; } 22%, 100% { fill: #0c0c11; stroke: rgba(255,255,255,.18); } }
.ring-run { fill: none; stroke-width: 3; stroke-linecap: round; stroke-dasharray: 100; transform: rotate(-90deg); transform-origin: 260px 200px; animation: lap 6s linear infinite; }
@keyframes lap { from { stroke-dashoffset: 100; } to { stroke-dashoffset: 0; } }
.check-bg { fill: #0c0c11; stroke: rgba(212,255,63,.4); stroke-width: 1.5; animation: chk 6s linear infinite; }
@keyframes chk { 0%, 90% { fill: #0c0c11; } 94%, 100% { fill: #d4ff3f; } }
.check { fill: none; stroke: #d4ff3f; stroke-width: 9; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 100; animation: chkDraw 6s linear infinite; }
@keyframes chkDraw { 0%, 88% { stroke-dashoffset: 100; stroke: #d4ff3f; } 94%, 100% { stroke-dashoffset: 0; stroke: #050507; } }

@media (prefers-reduced-motion: reduce) { .illus * { animation: none !important; } }
</style>
