<template>
  <div class="scene">
    <div class="top">
      <span>fleet · <b>linux-prod</b></span>
      <span>rollout <b>v0.4.{{ ver }}</b> · signed · {{ rolled }}/{{ hosts.length }}</span>
    </div>
    <div class="fleet">
      <span v-for="(h, i) in hosts" :key="i" :class="h.st" :title="`host-${i}`"></span>
    </div>
    <div class="stats">
      <div><span>online</span><b>{{ count('ok') + count('upd') }}</b></div>
      <div><span>updating</span><b class="u">{{ count('upd') }}</b></div>
      <div><span>offline</span><b class="r">{{ count('off') }}</b></div>
      <div><span>policy</span><b class="l">security-focused</b></div>
    </div>
    <transition-group tag="ol" name="row" class="audit">
      <li v-for="l in log" :key="l.id"><time>{{ l.t }}</time><span :class="l.c">{{ l.m }}</span></li>
    </transition-group>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useTicker, clock } from './useTicker.js'

const N = 48
const hosts = ref(Array.from({ length: N }, () => ({ st: 'ok', v: 1 })))
const ver = ref(2)
const log = ref([])
let wave = 0, id = 0, tick = 0
const count = (st) => hosts.value.filter((h) => h.st === st).length
const rolled = computed(() => hosts.value.filter((h) => h.v === ver.value && h.st !== 'upd').length)
const note = (m, c = '') => { log.value.unshift({ id: id++, t: clock(), m, c }); log.value.length = Math.min(log.value.length, 3) }
note('policy security-focused applied · linux-prod')
note(`rollout v0.4.${ver.value} started · signature verified`, 'l')

useTicker(() => {
  tick++
  // rollout wave: a few hosts at a time
  hosts.value.forEach((h) => { if (h.st === 'upd' && --h.t <= 0) { h.st = 'ok'; h.v = ver.value } })
  if (tick % 3 === 0 && wave < N) {
    const h = hosts.value[wave++]
    if (h.st === 'ok') { h.st = 'upd'; h.t = 6 }
  }
  if (wave >= N && !hosts.value.some((h) => h.st === 'upd') && tick % 40 === 0) {
    note(`rollout v0.4.${ver.value} complete`, 'l')
    ver.value++; wave = 0
    note(`rollout v0.4.${ver.value} started · signature verified`, 'l')
  }
  // occasional missed heartbeat, then recovery
  if (Math.random() < 0.025) {
    const i = Math.floor(Math.random() * N), h = hosts.value[i]
    if (h.st === 'ok') { h.st = 'off'; h.t = 30; note(`host-${i} heartbeat missed`, 'r') }
  }
  hosts.value.forEach((h, i) => { if (h.st === 'off' && --h.t <= 0) { h.st = 'ok'; note(`host-${i} reconnected · spool replayed`) } })
}, 120)
</script>

<style scoped>
.scene { display: flex; flex-direction: column; gap: .8rem; flex: 1; }
.top { display: flex; justify-content: space-between; font-size: .66rem; color: var(--text-3); }
.top b { color: var(--text); font-weight: 500; }
.fleet { display: grid; grid-template-columns: repeat(16, 1fr); gap: .28rem; }
.fleet span { aspect-ratio: 1; border-radius: 4px; background: rgba(212,255,63,.3); transition: background .3s, box-shadow .3s; }
.fleet .upd { background: var(--violet); box-shadow: 0 0 10px var(--violet); animation: pulse .6s ease-in-out infinite alternate; }
.fleet .off { background: var(--rose); box-shadow: 0 0 12px var(--rose); }
@keyframes pulse { to { opacity: .5; } }
.stats { display: grid; grid-template-columns: repeat(3, auto) 1fr; gap: 1.2rem; }
.stats span { display: block; font-size: .66rem; text-transform: uppercase; letter-spacing: .08em; color: var(--text-3); }
.stats b { font-weight: 500; color: var(--text); font-variant-numeric: tabular-nums; }
.stats .u { color: var(--violet-2); } .stats .r { color: var(--rose); } .stats .l { color: var(--lime); text-align: right; display: block; }
.stats div:last-child span { text-align: right; }
.audit { list-style: none; margin: auto 0 0; padding: .6rem 0 0; border-top: 1px dashed rgba(255,255,255,.08); display: grid; gap: .22rem; font-size: .66rem; color: var(--text-2); min-height: 3.9rem; }
.audit li { display: flex; gap: .6rem; min-width: 0; } .audit li span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.audit time { flex: none; color: var(--text-3); }
.audit .l { color: var(--lime); } .audit .r { color: var(--rose); }
.row-enter-active { transition: all .4s var(--ease); } .row-enter-from { opacity: 0; transform: translateY(-6px); } .row-leave-active { display: none; }
</style>
