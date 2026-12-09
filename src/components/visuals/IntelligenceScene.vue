<template>
  <div class="scene">
    <p class="ask">{{ q.slice(0, qn) }}<i v-if="stage === 'ask'" class="caret"></i></p>
    <div class="search" :class="{ on: stage !== 'ask' }">
      <span class="spin" :class="{ done: stage === 'answer' || stage === 'hold' }"></span>
      {{ stage === 'search' ? 'searching telemetry' : 'evidence found' }} · <b>{{ scanned.toLocaleString() }}</b> events · <b>{{ hits }}</b> relevant
    </div>
    <div class="answer">
      <p v-for="(l, i) in cur.lines.slice(0, shown)" :key="qi + '-' + i">
        <span class="tag" :class="l[0]">{{ names[l[0]] }}</span>
        <span class="txt">{{ l[1] }}</span>
        <span class="ref" v-if="l[2]">{{ l[2] }}</span>
      </p>
    </div>
    <p class="foot">read-only · every claim tagged · <b>references point to raw events</b></p>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useTicker } from './useTicker.js'

const names = { obs: 'observed', inf: 'inferred', gen: 'general' }
const qa = [
  { q: 'Why did curl open a connection at 12:04?', hits: 3, lines: [
    ['obs', 'exec curl by bash, parent sshd', 'evt 4211·exec'],
    ['obs', 'dns query, then tcp connect :443', 'evt 4211·net'],
    ['inf', 'outbound https request from an ssh session', ''],
    ['gen', 'tls negotiation follows the tcp handshake', ''],
  ] },
  { q: 'What changed /etc/hosts this morning?', hits: 2, lines: [
    ['obs', 'write by python3 pid 5102 at 09:12:07', 'evt 5102·file'],
    ['obs', 'python3 started by cron, uid 0', 'evt 5099·exec'],
    ['inf', 'a scheduled job edited host resolution', ''],
    ['gen', 'review the cron entry that launched it', ''],
  ] },
]
const qi = ref(0)
const cur = computed(() => qa[qi.value])
const q = computed(() => cur.value.q)
const qn = ref(0), shown = ref(0), scanned = ref(0), hits = ref(0)
const stage = ref('ask')
let wait = 0

useTicker(() => {
  if (stage.value === 'ask') { if (++qn.value >= q.value.length) { stage.value = 'search'; wait = 0 } }
  else if (stage.value === 'search') {
    scanned.value += 4000 + Math.floor(Math.random() * 3000)
    if (++wait > 14) { hits.value = cur.value.hits; stage.value = 'answer'; wait = 0 }
  } else if (stage.value === 'answer') {
    if (++wait % 9 === 0) shown.value++
    if (shown.value >= cur.value.lines.length) { stage.value = 'hold'; wait = 0 }
  } else if (++wait > 60) {
    qi.value = (qi.value + 1) % qa.length
    qn.value = shown.value = scanned.value = hits.value = 0; stage.value = 'ask'
  }
}, 55)
</script>

<style scoped>
.scene { display: flex; flex-direction: column; gap: .75rem; flex: 1; }
.ask { margin: 0; align-self: flex-end; max-width: 88%; min-height: 1.4em; padding: .6rem .85rem; border-radius: 14px 14px 3px 14px; background: rgba(139,92,246,.2); border: 1px solid rgba(139,92,246,.4); color: var(--text); font: .86rem var(--body); }
.caret { display: inline-block; width: 2px; height: 1em; margin-left: 2px; vertical-align: -2px; background: var(--text); animation: blink 1s steps(1) infinite; }
@keyframes blink { 50% { opacity: 0; } }
.search { font-size: .66rem; color: var(--text-3); opacity: 0; transition: opacity .3s; display: flex; align-items: center; gap: .45rem; }
.search.on { opacity: 1; } .search b { color: var(--text); font-weight: 500; font-variant-numeric: tabular-nums; }
.spin { width: .7rem; height: .7rem; border-radius: 50%; border: 1.5px solid rgba(212,255,63,.25); border-top-color: var(--lime); animation: spin .7s linear infinite; }
.spin.done { animation: none; background: var(--lime); border-color: var(--lime); }
@keyframes spin { to { transform: rotate(360deg); } }
.answer { display: grid; gap: .45rem; padding: .8rem; border-radius: 14px; background: #0f0f15; border: 1px solid rgba(255,255,255,.08); min-height: 8.4rem; align-content: start; }
.answer p { margin: 0; display: grid; grid-template-columns: 5.2rem 1fr auto; gap: .5rem; align-items: baseline; font-size: .7rem; color: var(--text); animation: typein .5s var(--ease) both; }
@keyframes typein { from { opacity: 0; transform: translateY(5px); } }
.tag { font-size: .66rem; text-transform: uppercase; letter-spacing: .1em; }
.obs { color: var(--lime); } .inf { color: var(--violet-2); } .gen { color: var(--cyan); }
.ref { font-size: .66rem; padding: .05rem .35rem; border-radius: 4px; background: rgba(212,255,63,.1); color: var(--lime); white-space: nowrap; }
</style>
