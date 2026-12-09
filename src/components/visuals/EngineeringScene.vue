<template>
  <div class="eng" aria-label="Illustration: a change passing spec, build, review, test, bench and documentation gates">
    <div class="head">
      <span class="pr">change <b>#{{ change }}</b> · codec: delta-of-delta timestamps</span>
      <span class="state" :class="{ ok: cur >= gates.length }">{{ cur >= gates.length ? 'verified' : 'in verification' }}</span>
    </div>

    <ol class="rail">
      <li v-for="(g, i) in gates" :key="g.k" :class="i < cur ? 'done' : i === cur ? 'run' : 'wait'">
        <span class="dot"><svg v-if="i < cur" viewBox="0 0 16 16"><path d="M4 8.5l2.6 2.6L12 5.6" /></svg></span>
        <span class="lbl">{{ g.k }}</span>
      </li>
      <span class="fill" :style="{ width: `calc((100% - var(--dw, 2.4rem)) * ${Math.min(cur + prog / 100, gates.length - 1) / (gates.length - 1)})` }"></span>
    </ol>

    <div class="panel">
      <div class="ptitle"><span>{{ (gates[cur] || gates[gates.length - 1]).k }}</span><em>{{ cur >= gates.length ? 'complete' : Math.round(prog) + '%' }}</em></div>
      <transition-group tag="ul" name="ln" class="lines">
        <li v-for="l in shown" :key="l.id" :class="l.c">{{ l.t }}</li>
      </transition-group>
    </div>

    <div class="adr" :class="{ on: cur >= gates.length }">
      <span class="tag">ADR-0007</span>
      <span v-for="f in adr" :key="f" class="f">{{ f }}</span>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useTicker } from './useTicker.js'

const adr = ['problem', 'alternatives', 'decision', 'trade-offs', 'limitations', 'benchmarks']
const gates = [
  { k: 'spec', lines: [['', 'spec 0007 · timestamp column encoding'], ['', 'acceptance: lossless round-trip, ordered input'], ['ok', 'open questions 3 → 0']] },
  { k: 'build', lines: [['', 'cargo build --release --locked'], ['', 'clippy -D warnings · 0 findings'], ['ok', 'artifact reproducible · sha matches ci']] },
  { k: 'review', lines: [['', 'reviewers: 2 requested'], ['warn', 'comment: handle clock going backwards'], ['ok', 'fixed in 3f9a1c2 · approved']] },
  { k: 'test', lines: [['', 'unit · property · fuzz (round-trip)'], ['ok', '{n} passed · 0 failed'], ['ok', 'fuzz 10 min · 0 crashes']] },
  { k: 'bench', lines: [['', 'dataset pinned · sha256 9f2c…e41a'], ['', 'run queued on reference hardware'], ['warn', 'result: not yet measured · no claim made']] },
  { k: 'document', lines: [['', 'writing ADR-0007'], ['', 'alternatives: gorilla, simple delta, none'], ['ok', 'decision recorded with trade-offs']] },
]
const change = 142
const cur = ref(0), prog = ref(0), tests = ref(0)
let id = 0, hold = 0
const shown = computed(() => {
  const g = gates[Math.min(cur.value, gates.length - 1)]
  const n = cur.value >= gates.length ? g.lines.length : Math.min(g.lines.length, Math.floor(prog.value / 30) + 1)
  return g.lines.slice(0, n).map(([c, t], i) => ({ id: `${cur.value}-${i}`, c, t: t.replace('{n}', tests.value) }))
})

useTicker(() => {
  if (cur.value >= gates.length) { if (++hold > 45) { cur.value = 0; prog.value = 0; tests.value = 0; hold = 0 } return }
  prog.value += 2.4
  if (gates[cur.value].k === 'test') tests.value = Math.min(412, Math.round(prog.value * 4.4))
  if (prog.value >= 100) { cur.value++; prog.value = 0; id++ }
}, 70)
</script>

<style scoped>
.eng { display: flex; flex-direction: column; gap: 1rem; padding: 1.2rem; border-radius: 22px; background: #07070a; border: 1px solid rgba(255,255,255,.1); box-shadow: 0 50px 120px -30px rgba(0,0,0,.9), 0 0 90px -30px rgba(212,255,63,.25); font-family: var(--mono); font-size: .74rem; color: var(--text-2); }
.head { display: flex; justify-content: space-between; align-items: center; gap: 1rem; }
.pr { color: var(--text-3); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; } .pr b { color: var(--text); font-weight: 500; }
.state { flex: none; padding: .15rem .6rem; border-radius: 99px; font-size: .66rem; text-transform: uppercase; letter-spacing: .08em; color: var(--orange); border: 1px solid rgba(255,138,76,.45); }
.state.ok { color: #050507; background: var(--lime); border-color: var(--lime); }
.rail { position: relative; list-style: none; margin: .4rem 0 0; padding: 0; display: flex; justify-content: space-between; }
.rail::before { content: ""; position: absolute; left: 1.2rem; right: 1.2rem; top: 1.2rem; height: 2px; background: rgba(255,255,255,.08); }
.fill { position: absolute; left: 1.2rem; top: 1.2rem; height: 2px; background: linear-gradient(90deg, #d4ff3f, #8b5cf6); box-shadow: 0 0 10px rgba(212,255,63,.6); transition: width .1s linear; }
.rail li { position: relative; z-index: 1; display: flex; flex-direction: column; align-items: center; gap: .45rem; width: 2.4rem; }
.dot { display: grid; place-items: center; width: 2.4rem; height: 2.4rem; border-radius: 50%; background: #0c0c11; border: 1.5px solid rgba(255,255,255,.18); transition: all .3s; }
.dot svg { width: 1rem; fill: none; stroke: #050507; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
.done .dot { background: var(--lime); border-color: var(--lime); }
.run .dot { border-color: var(--lime); box-shadow: 0 0 0 6px rgba(212,255,63,.1), 0 0 24px rgba(212,255,63,.5); }
.run .dot::after { content: ""; width: .6rem; height: .6rem; border-radius: 50%; background: var(--lime); animation: blink 1s ease-in-out infinite; }
@keyframes blink { 50% { opacity: .2; } }
.lbl { font-size: .68rem; color: var(--text-3); white-space: nowrap; } .done .lbl, .run .lbl { color: var(--text); }
.panel { padding: .85rem .95rem; border-radius: 14px; background: #000; border: 1px solid rgba(255,255,255,.07); min-height: 7.2rem; }
.ptitle { display: flex; justify-content: space-between; margin-bottom: .55rem; text-transform: uppercase; letter-spacing: .1em; font-size: .66rem; color: var(--lime); }
.ptitle em { font-style: normal; color: var(--text-3); font-variant-numeric: tabular-nums; }
.lines { list-style: none; margin: 0; padding: 0; display: grid; gap: .3rem; }
.lines li { color: var(--text-2); } .lines li::before { content: "› "; color: var(--text-3); }
.lines .ok { color: var(--lime); } .lines .warn { color: var(--orange); }
.ln-enter-active { transition: all .35s var(--ease); } .ln-enter-from { opacity: 0; transform: translateX(-6px); } .ln-leave-active { display: none; }
.adr { display: flex; flex-wrap: wrap; gap: .3rem; align-items: center; opacity: .35; transition: opacity .5s; }
.adr.on { opacity: 1; }
.adr .tag { padding: .2rem .5rem; border-radius: 6px; background: rgba(139,92,246,.18); color: var(--violet-2); }
.adr .f { padding: .2rem .45rem; border-radius: 6px; border: 1px solid rgba(255,255,255,.1); font-size: .66rem; }
.adr.on .f { border-color: rgba(212,255,63,.3); color: var(--text); }
.eng { min-width: 0; max-width: 100%; }
@media (max-width: 720px) {
  .eng { padding: .9rem; font-size: .7rem; }
  .head { flex-wrap: wrap; gap: .5rem; }
  .rail { --dw: 1.9rem; } .dot { width: 1.9rem; height: 1.9rem; } .rail li { width: 1.9rem; }
  .rail::before, .fill { left: .95rem; top: .95rem; } .rail::before { right: .95rem; }
  .lbl { font-size: .64rem; letter-spacing: -.02em; }
}
</style>
