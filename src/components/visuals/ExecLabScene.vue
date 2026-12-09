<template>
  <div class="scene">
    <code class="q"><span>$</span> {{ cmd.slice(0, cn) }}<i v-if="head === 0" class="caret"></i></code>
    <div class="wf">
      <div v-for="lane in lanes" :key="lane.k" class="lane">
        <span class="ln">{{ lane.k }}</span>
        <div class="track">
          <span v-for="s in spans.filter((x) => x.l === lane.k && x.a <= head)" :key="s.n + s.a" class="span" :class="lane.k"
                :style="{ left: s.a + '%', width: Math.max(1.2, Math.min(s.w, head - s.a)) + '%' }"></span>
        </div>
      </div>
      <span class="ph" :style="{ left: `calc(4.6rem + (100% - 4.6rem) * ${head / 100})` }"></span>
    </div>
    <div class="now">
      <span class="t">+{{ (head * 1.84).toFixed(1) }} ms</span>
      <span :class="['k', active?.l]">{{ active?.l || 'wait' }}</span>
      <span class="call">{{ active?.n || 'waiting for command' }}</span>
    </div>
    <p class="foot">one command · <b>user space · kernel · network</b> on one timeline</p>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useTicker } from './useTicker.js'

const cmd = 'curl https://example.com'
const lanes = [{ k: 'user' }, { k: 'kernel' }, { k: 'net' }]
const spans = [
  { l: 'user', a: 0, w: 6, n: 'bash fork → execve(curl)' },
  { l: 'kernel', a: 4, w: 6, n: 'execve · mmap · openat libssl.so' },
  { l: 'user', a: 11, w: 5, n: 'getaddrinfo("example.com")' },
  { l: 'net', a: 14, w: 10, n: 'dns A example.com → 93.184.215.14' },
  { l: 'kernel', a: 25, w: 4, n: 'socket() · connect(fd 5, :443)' },
  { l: 'net', a: 28, w: 10, n: 'tcp syn → syn-ack → ack' },
  { l: 'net', a: 39, w: 18, n: 'tls 1.3 handshake · sni example.com' },
  { l: 'user', a: 58, w: 6, n: 'write GET / HTTP/2' },
  { l: 'net', a: 63, w: 18, n: 'response 200 · 1.2 kb' },
  { l: 'kernel', a: 82, w: 6, n: 'read(fd 5) · write(fd 1)' },
  { l: 'kernel', a: 90, w: 6, n: 'close(fd 5) · exit_group(0)' },
]
const cn = ref(0), head = ref(0)
const active = computed(() => [...spans].reverse().find((s) => s.a <= head.value && head.value <= s.a + s.w + 1) || (head.value > 0 ? spans.filter((s) => s.a <= head.value).pop() : null))
let hold = 0

useTicker(() => {
  if (cn.value < cmd.length) { cn.value++; return }
  if (head.value < 100) { head.value = Math.min(100, head.value + 0.5); return }
  if (++hold > 30) { cn.value = 0; head.value = 0; hold = 0 }
}, 55)
</script>

<style scoped>
.scene { display: flex; flex-direction: column; gap: .9rem; flex: 1; }
.q { display: block; padding: .7rem .85rem; border-radius: 12px; background: #000; border: 1px solid rgba(255,255,255,.08); font-size: .76rem; color: var(--text); }
.q span { color: var(--lime); }
.caret { display: inline-block; width: .45rem; height: .9em; margin-left: 1px; vertical-align: -2px; background: var(--lime); animation: blink 1s steps(1) infinite; }
@keyframes blink { 50% { opacity: 0; } }
.wf { position: relative; display: grid; gap: .5rem; }
.lane { display: grid; grid-template-columns: 4.6rem 1fr; align-items: center; }
.ln { font-size: .66rem; text-transform: uppercase; letter-spacing: .08em; color: var(--text-3); }
.track { position: relative; height: 1.35rem; border-radius: 6px; background: #0c0c11; border: 1px solid rgba(255,255,255,.06); }
.span { position: absolute; top: 3px; bottom: 3px; border-radius: 4px; }
.span.user { background: var(--violet); box-shadow: 0 0 10px rgba(139,92,246,.6); }
.span.kernel { background: var(--orange); box-shadow: 0 0 10px rgba(255,138,76,.6); }
.span.net { background: var(--lime); box-shadow: 0 0 10px rgba(212,255,63,.6); }
.ph { position: absolute; top: -4px; bottom: -4px; width: 2px; background: #f4f3ee; box-shadow: 0 0 10px #fff; }
.now { display: grid; grid-template-columns: 4.6rem 3.6rem 1fr; gap: .6rem; align-items: center; padding: .55rem .7rem; border-radius: 10px; background: #0f0f15; border: 1px solid rgba(255,255,255,.08); font-size: .7rem; }
.now .t { color: var(--text-3); font-variant-numeric: tabular-nums; }
.now .call { color: var(--text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.k { text-align: center; padding: .08rem .3rem; border-radius: 5px; font-size: .66rem; text-transform: uppercase; background: rgba(255,255,255,.06); color: var(--text-3); }
.k.user { color: var(--violet-2); background: rgba(139,92,246,.15); } .k.kernel { color: var(--orange); background: rgba(255,138,76,.12); } .k.net { color: var(--lime); background: rgba(212,255,63,.1); }
</style>
