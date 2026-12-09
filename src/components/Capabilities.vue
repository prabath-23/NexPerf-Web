<template>
  <section class="band light caps">
    <div class="wrap">
      <div class="caps-head" v-reveal>
        <div>
          <p class="eyebrow">What it does</p>
          <h2>{{ main.title === 'Features' || main.title === 'Capabilities' ? `Everything ${short} does.` : main.title }}</h2>
        </div>
        <dl class="counts">
          <div><dt>{{ main.title.toLowerCase() }}</dt><dd>{{ String(main.items.length).padStart(2, '0') }}</dd></div>
          <div v-for="g in side" :key="g.title"><dt>{{ g.title.toLowerCase() }}</dt><dd>{{ String(g.items.length).padStart(2, '0') }}</dd></div>
        </dl>
      </div>

      <div class="caps-body" :class="{ 'has-side': side.length || principles }">
        <ul class="tiles">
          <li v-for="(f, i) in main.items" :key="f" v-reveal="i % 8" class="tile">
            <span class="ic"><component :is="iconFor(f)" :size="17" :stroke-width="1.8" aria-hidden="true" /></span>
            <span class="t">{{ f }}</span>
            <span class="n">{{ String(i + 1).padStart(2, '0') }}</span>
          </li>
        </ul>

        <aside v-if="side.length || principles" class="side">
          <div v-for="g in side" :key="g.title" v-reveal class="panel">
            <h3>{{ g.title }}</h3>
            <ol :class="{ steps: g.items.length <= 6 }">
              <li v-for="(x, i) in g.items" :key="x"><b v-if="g.items.length <= 6">{{ i + 1 }}</b>{{ x }}</li>
            </ol>
          </div>
          <div v-if="principles" v-reveal class="panel violet">
            <h3><ShieldCheck :size="17" aria-hidden="true" /> Principles</h3>
            <ol class="steps"><li v-for="(x, i) in principles" :key="x"><b>{{ i + 1 }}</b>{{ x }}</li></ol>
          </div>
        </aside>
      </div>

      <p v-if="note" v-reveal class="caps-note"><Info :size="16" aria-hidden="true" /><span>{{ note }}</span></p>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import * as L from '@lucide/vue'

const props = defineProps({ product: { type: Object, required: true } })
const main = computed(() => props.product.groups[0])
const side = computed(() => props.product.groups.slice(1))
const principles = computed(() => props.product.principles)
const note = computed(() => props.product.note)
const short = computed(() => props.product.name.replace('NexPerf ', 'the '))

// First matching keyword picks the tile icon.
const rules = [
  [/cpu|memory|resource/i, 'Cpu'], [/hierarch|tree/i, 'GitFork'], [/process/i, 'Activity'], [/dns/i, 'Globe'],
  [/integrity|checksum|corruption/i, 'FileCheck'], [/file|segment/i, 'FileText'], [/auth|rbac|user|access/i, 'KeyRound'],
  [/security|threat|posture|detection/i, 'ShieldCheck'], [/system call|syscall|kernel/i, 'Terminal'], [/log/i, 'ScrollText'],
  [/application/i, 'AppWindow'], [/buffer|spool|write-ahead/i, 'HardDrive'], [/compress|zstandard|lz4|packing/i, 'Archive'],
  [/secure|tls|encrypt|signed/i, 'Lock'], [/policy|policies|config/i, 'Settings2'], [/health/i, 'HeartPulse'],
  [/filter|prun|bloom|predicate/i, 'Filter'], [/transform|normaliz|enrich/i, 'Shuffle'], [/dedup|duplicate|idempot/i, 'Copy'],
  [/rout/i, 'Route'], [/batch/i, 'Layers'], [/adapter|integration|mcp/i, 'Plug'], [/malformed|reject|dropped|loss|alert/i, 'TriangleAlert'],
  [/binary|serial|framing|integer|zigzag/i, 'Binary'], [/dictionar|template/i, 'BookA'], [/timestamp|time-based|timeline|retention/i, 'Clock'],
  [/index/i, 'Hash'], [/column/i, 'Columns3'], [/run-length/i, 'Rows3'], [/block|header|footer/i, 'Boxes'], [/schema|metadata/i, 'Braces'],
  [/decompress/i, 'SearchCode'], [/quer|sql|search|explorer/i, 'Search'], [/storage|stor|append/i, 'Database'], [/throughput|vectori|ingest/i, 'Zap'],
  [/network|connection|graph/i, 'Network'], [/sequence|ack|retr|recover|interrupt/i, 'RefreshCw'], [/backpressure|bandwidth/i, 'Gauge'],
  [/stream|live/i, 'Radio'], [/correlat/i, 'Waypoints'], [/scal|fleet|deploy|enrol/i, 'Server'], [/tenant|organization|enterprise/i, 'Building2'],
  [/report|export/i, 'FileBarChart'], [/dashboard|visuali|drill/i, 'LayoutDashboard'], [/save|workspace/i, 'Save'], [/version|update/i, 'PackageCheck'],
  [/ai|natural|explanation|recommend|root cause|anomal|context/i, 'Sparkles'], [/evidence|reference/i, 'ListChecks'], [/provider/i, 'Unplug'],
  [/latency|profil|encode|decode/i, 'Timer'], [/comparison|compatib/i, 'Scale'], [/inspection|raw/i, 'Eye'], [/compaction/i, 'Combine'],
  [/investigation|historical/i, 'Telescope'], [/aggregat/i, 'ChartColumn'], [/monitor/i, 'Eye'],
]
const iconFor = (s) => L[(rules.find(([re]) => re.test(s)) || [, 'Box'])[1]]
const { ShieldCheck, Info } = L
</script>

<style scoped>
.caps-head { display: flex; justify-content: space-between; align-items: flex-end; gap: 2rem; margin-bottom: clamp(1rem, 3.4vh, 2rem); }
.caps-head h2 { margin: 0; }
.counts { display: flex; gap: .5rem; margin: 0; }
.counts div { padding: .55rem .9rem; border-radius: 14px; border: 1px solid var(--line); background: var(--surface); text-align: right; }
.counts dt { font: 500 .66rem var(--mono); text-transform: uppercase; letter-spacing: .1em; color: var(--text-3); }
.counts dd { margin: 0; font: 700 1.6rem/1.1 var(--display); color: var(--lime); letter-spacing: -.03em; }

.caps-body { display: grid; gap: clamp(.7rem, 1.8vh, 1rem); }
.caps-body.has-side { grid-template-columns: minmax(0, 1fr) minmax(240px, 300px); align-items: start; }
.tiles { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: .5rem; }
.tile { position: relative; display: flex; align-items: center; gap: .7rem; min-height: clamp(2.9rem, 6.4vh, 3.4rem); padding: .55rem .8rem; border-radius: 12px; background: var(--surface); border: 1px solid var(--line); font-size: .86rem; line-height: 1.3; color: var(--text); transition: border-color .25s, background .25s, transform .25s var(--ease); }
.tile:hover { border-color: rgba(212,255,63,.4); background: linear-gradient(135deg, rgba(212,255,63,.07), var(--surface) 70%); transform: translateY(-2px); }
.ic { flex: none; display: grid; place-items: center; width: 2rem; height: 2rem; border-radius: 9px; color: var(--lime); background: rgba(212,255,63,.07); border: 1px solid rgba(212,255,63,.18); transition: background .25s, color .25s; }
.tile:hover .ic { background: var(--lime); color: #050507; }
.t { flex: 1; min-width: 0; }
.n { align-self: flex-start; font: 500 .66rem var(--mono); color: var(--text-3); opacity: .7; }

.side { display: grid; gap: .7rem; }
.panel { padding: 1rem 1.1rem; border-radius: 16px; border: 1px solid rgba(34,211,238,.3); background: linear-gradient(160deg, rgba(34,211,238,.07), var(--surface) 60%); }
.panel h3 { display: flex; align-items: center; gap: .45rem; margin: 0 0 .75rem; font-size: 1rem; color: var(--cyan); }
.panel ol { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: .35rem; }
.panel ol li { padding: .25rem .55rem; border-radius: 7px; background: rgba(255,255,255,.04); border: 1px solid var(--line); font: 500 .74rem var(--mono); color: var(--text-2); }
.panel ol.steps { display: grid; gap: .45rem; }
.panel ol.steps li { display: flex; gap: .6rem; align-items: baseline; padding: 0; border: 0; background: none; font: .86rem/1.35 var(--body); color: var(--text); }
.panel ol.steps b { flex: none; display: grid; place-items: center; width: 1.3rem; height: 1.3rem; border-radius: 50%; font: 600 .66rem var(--mono); color: #050507; background: var(--cyan); transform: translateY(-.05em); }
.panel.violet { border-color: rgba(139,92,246,.35); background: linear-gradient(160deg, rgba(139,92,246,.09), var(--surface) 60%); }
.panel.violet h3 { color: var(--violet-2); } .panel.violet ol.steps b { background: var(--violet-2); }

.caps-note { display: flex; gap: .7rem; align-items: flex-start; margin: clamp(.8rem, 2.2vh, 1.3rem) 0 0; padding: .8rem 1rem; border-radius: 12px; border-left: 2px solid var(--cyan); background: rgba(34,211,238,.05); color: var(--text-2); font-size: .88rem; line-height: 1.45; }
.caps-note svg { flex: none; margin-top: .15rem; color: var(--cyan); }

@media (max-width: 900px) {
  .caps-body.has-side { grid-template-columns: 1fr; }
  .caps-head { flex-direction: column; align-items: flex-start; gap: 1rem; }
}
@media (max-width: 520px) { .tiles { grid-template-columns: 1fr; } .tile { min-height: 2.7rem; } }
</style>
