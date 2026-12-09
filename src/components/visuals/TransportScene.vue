<template>
  <div class="scene">
    <div class="lanes">
      <div class="node">agent<small>spool · {{ unacked }} unacked</small>
        <span class="spool"><i v-for="n in 8" :key="n" :class="{ on: n <= unacked }"></i></span>
      </div>
      <div class="wire">
        <span class="lock">mTLS 1.3</span>
        <span v-for="p in packets" :key="p.id" class="pkt" :class="[p.kind, { lost: p.lost }]"
              :style="{ left: `calc(${(p.kind === 'ack' ? 1 - p.p : p.p) * 100}% - ${(p.kind === 'ack' ? 1 - p.p : p.p) * 5.2}rem)`, top: p.lane * 30 + 14 + 'px' }">
          {{ p.kind === 'ack' ? '← ack ' + p.seq : (p.retry ? '↻ ' : '') + 'seq ' + p.seq + ' →' }}
        </span>
      </div>
      <div class="node">ingest<small>idempotent</small></div>
    </div>
    <div class="stats">
      <div><span>sent</span><b>{{ s.sent }}</b></div>
      <div><span>acked</span><b>{{ s.acked }}</b></div>
      <div><span>retried</span><b class="o">{{ s.retried }}</b></div>
      <div><span>duplicates dropped</span><b class="v">{{ s.dups }}</b></div>
      <div><span>lost unreported</span><b class="l">0</b></div>
    </div>
    <transition-group tag="ol" name="row" class="log">
      <li v-for="l in log" :key="l.id"><time>{{ l.t }}</time>{{ l.m }}</li>
    </transition-group>
  </div>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { useTicker, clock } from './useTicker.js'

const packets = ref([])
const s = reactive({ sent: 1040, acked: 1040, retried: 0, dups: 0 })
const log = ref([])
const pending = new Map()
let seq = 1041, id = 0, tick = 0, lane = 0
const unacked = computed(() => Math.min(8, pending.size))

const note = (m) => { log.value.unshift({ id: id++, t: clock(), m }); log.value.length = Math.min(log.value.length, 2) }
const send = (n, retry = false) => {
  const lost = !retry && Math.random() < 0.12
  packets.value.push({ id: id++, kind: 'seq', seq: n, p: 0, lane: lane++ % 4, lost, retry })
  pending.set(n, tick)
  if (!retry) s.sent++
}

useTicker(() => {
  tick++
  if (tick % 14 === 0) send(seq++)
  for (const p of packets.value) {
    p.p += 0.035
    if (p.lost && p.p > 0.5) p.gone = true
  }
  for (const p of packets.value.filter((q) => q.p >= 1 && !q.gone)) {
    if (p.kind === 'seq') {
      const dup = p.retry && Math.random() < 0.35
      if (dup) { s.dups++; note(`seq ${p.seq} duplicate · dropped at ingest`) }
      packets.value.push({ id: id++, kind: 'ack', seq: p.seq, p: 0, lane: p.lane })
    } else if (pending.has(p.seq)) { pending.delete(p.seq); s.acked++ }
  }
  for (const p of packets.value.filter((q) => q.gone && !q.reported)) { p.reported = true; note(`seq ${p.seq} no ack · retry scheduled`) }
  for (const [n, t] of pending) if (tick - t > 60 && !packets.value.some((q) => q.seq === n && !q.gone)) { s.retried++; send(n, true) }
  packets.value = packets.value.filter((q) => q.p < 1 && !(q.gone && q.p > 0.62))
}, 60)
</script>

<style scoped>
.scene { display: flex; flex-direction: column; gap: .9rem; flex: 1; }
.lanes { display: grid; grid-template-columns: auto 1fr auto; gap: .8rem; align-items: center; }
.node { padding: .9rem .8rem; border-radius: 14px; background: #0f0f15; border: 1px solid rgba(255,255,255,.12); color: var(--text); text-align: center; font: 600 .95rem var(--display); }
.node small { display: block; font: 400 .66rem var(--mono); color: var(--text-3); }
.spool { display: flex; gap: 2px; justify-content: center; margin-top: .5rem; }
.spool i { width: 5px; height: 10px; border-radius: 2px; background: #26262e; transition: background .2s; }
.spool i.on { background: var(--violet); }
.wire { position: relative; height: 136px; border-top: 1px dashed rgba(255,255,255,.15); border-bottom: 1px dashed rgba(255,255,255,.15); }
.lock { position: absolute; top: -.7rem; left: 50%; translate: -50% 0; padding: .05rem .55rem; border-radius: 99px; background: #07070a; border: 1px solid rgba(255,138,76,.5); color: var(--orange); font-size: .66rem; text-transform: uppercase; letter-spacing: .1em; white-space: nowrap; }
.pkt { position: absolute; width: 5.2rem; text-align: center; padding: .18rem 0; border-radius: 6px; font-size: .66rem; white-space: nowrap; background: rgba(212,255,63,.12); color: var(--lime); border: 1px solid rgba(212,255,63,.3); }
.pkt.ack { background: rgba(139,92,246,.15); color: var(--violet-2); border-color: rgba(139,92,246,.35); }
.pkt.lost { animation: lose 1.2s forwards; }
@keyframes lose { 0%, 38% { opacity: 1; } 45% { background: rgba(255,92,138,.3); color: var(--rose); border-color: var(--rose); } 100% { opacity: 0; transform: translateY(14px); background: rgba(255,92,138,.3); color: var(--rose); } }
.stats { display: grid; grid-template-columns: repeat(5, auto); justify-content: space-between; gap: .6rem; }
.stats span { display: block; font-size: .66rem; text-transform: uppercase; letter-spacing: .06em; color: var(--text-3); }
.stats b { font-weight: 500; color: var(--text); font-variant-numeric: tabular-nums; }
.stats .o { color: var(--orange); } .stats .v { color: var(--violet-2); } .stats .l { color: var(--lime); }
.log { list-style: none; margin: auto 0 0; padding: .7rem 0 0; border-top: 1px dashed rgba(255,255,255,.08); font-size: .66rem; color: var(--text-2); display: grid; gap: .25rem; min-height: 2.6rem; }
.log time { color: var(--text-3); margin-right: .6rem; }
.row-enter-active { transition: all .4s var(--ease); } .row-enter-from { opacity: 0; transform: translateY(-6px); } .row-leave-active { display: none; }
</style>
