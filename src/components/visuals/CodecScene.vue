<template>
  <div class="scene">
    <div class="cols">
      <div class="raw">
        <span class="h">incoming json</span>
        <transition-group tag="ol" name="row">
          <li v-for="e in rows" :key="e.id">{"ts":{{ e.ts }},"pid":{{ e.pid }},"path":"{{ e.path }}"}</li>
        </transition-group>
      </div>
      <div class="enc">
        <span class="h">encoded columns</span>
        <transition-group tag="ol" name="row">
          <li v-for="e in rows" :key="e.id">
            <span class="dd" :class="{ z: e.dd === 0 }">ΔΔ {{ e.dd >= 0 ? '+' : '' }}{{ e.dd }}</span>
            <span class="pid">Δpid {{ e.dpid }}</span>
            <span class="ref" :class="{ new: e.fresh }">#{{ e.ref }}</span>
          </li>
        </transition-group>
      </div>
    </div>

    <div class="dict">
      <span class="h">path dictionary</span>
      <span v-for="(p, i) in dict" :key="p" class="entry" :class="{ new: i === dict.length - 1 && fresh }">#{{ i }} {{ p }}</span>
    </div>

    <div class="blocks">
      <span class="hdr">header</span>
      <span v-for="b in sealed" :key="b" class="blk sealed">block {{ b }} · zstd</span>
      <span class="blk open"><s :style="{ width: fill + '%' }"></s><em>block {{ sealed.length ? sealed[sealed.length - 1] + 1 : 0 }} · {{ fill.toFixed(0) }}%</em></span>
      <span class="ftr">index</span>
    </div>
    <p class="foot">this toy stream · <b>{{ kb(raw) }} json → {{ kb(enc) }} encoded</b></p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useTicker, pick } from './useTicker.js'

const paths = ['/usr/bin/curl', '/usr/bin/python3', '/bin/bash', '/usr/sbin/sshd', '/usr/bin/git', '/usr/bin/tar']
const dict = ref(['/usr/bin/curl', '/bin/bash'])
const fresh = ref(false)
const rows = ref([])
const sealed = ref([])
const fill = ref(0)
const raw = ref(0), enc = ref(0)
let ts = 1733565851210, prevD = 4, pid = 4211, id = 0

const kb = (b) => (b / 1024).toFixed(1) + ' kb'
const varint = (n) => (Math.abs(n) < 64 ? 1 : Math.abs(n) < 8192 ? 2 : 3)

const push = () => {
  const d = Math.random() < 0.75 ? 4 : 4 + Math.round((Math.random() - 0.3) * 6)
  ts += d
  const dd = d - prevD; prevD = d
  const npid = Math.random() < 0.8 ? pid : pid + Math.floor(Math.random() * 12) + 1
  const dpid = npid - pid; pid = npid
  const path = Math.random() < 0.7 ? pick(dict.value) : pick(paths)
  let ref_ = dict.value.indexOf(path)
  fresh.value = ref_ < 0
  if (ref_ < 0) { dict.value.push(path); ref_ = dict.value.length - 1; if (dict.value.length > 6) dict.value.splice(0, dict.value.length - 6) }
  const line = `{"ts":${ts},"pid":${pid},"path":"${path}"}`
  raw.value += line.length + 1
  enc.value += varint(dd) + varint(dpid) + 1 + (fresh.value ? path.length : 0)
  rows.value.unshift({ id: id++, ts, pid, path, dd, dpid, ref: ref_, fresh: fresh.value })
  rows.value.length = Math.min(rows.value.length, 4)
  fill.value += 7
  if (fill.value >= 100) { fill.value = 0; sealed.value.push(sealed.value.length ? sealed.value[sealed.value.length - 1] + 1 : 0); if (sealed.value.length > 2) sealed.value.shift() }
}
for (let i = 0; i < 4; i++) push()
useTicker(push, 700)
</script>

<style scoped>
.scene { display: flex; flex-direction: column; gap: .8rem; flex: 1; }
.h { display: block; margin-bottom: .4rem; font-size: .66rem; text-transform: uppercase; letter-spacing: .1em; color: var(--text-3); }
.cols { display: grid; grid-template-columns: 1.25fr 1fr; gap: .8rem; }
ol { list-style: none; margin: 0; padding: 0; display: grid; gap: .25rem; }
li { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-size: .66rem; padding: .28rem .45rem; border-radius: 6px; background: #000; border: 1px solid rgba(255,255,255,.06); }
.raw li { color: var(--text-3); }
.enc li { display: flex; gap: .5rem; color: var(--text); }
.dd { color: var(--lime); } .dd.z { color: var(--text-3); }
.pid { color: var(--violet-2); }
.ref { margin-left: auto; color: var(--orange); } .ref.new { color: #050507; background: var(--orange); padding: 0 .3rem; border-radius: 4px; }
.row-enter-active { transition: all .4s var(--ease); } .row-enter-from { opacity: 0; transform: translateY(-8px); }
.row-leave-active { display: none; } .row-move { transition: transform .4s var(--ease); }
.dict { display: flex; flex-wrap: nowrap; gap: .3rem; align-items: center; font-size: .66rem; overflow: hidden; mask-image: linear-gradient(90deg, #000 85%, transparent); }
.entry { flex: none; }
.dict .h { flex: none; margin: 0 .3rem 0 0; }
.entry { padding: .15rem .45rem; border-radius: 5px; background: rgba(255,138,76,.1); color: var(--orange); transition: background .4s; }
.entry.new { background: var(--orange); color: #050507; }
.blocks { display: flex; gap: .35rem; font-size: .66rem; height: 2.1rem; }
.blocks > span { padding: .5rem .55rem; border-radius: 8px; white-space: nowrap; }
.hdr { background: rgba(139,92,246,.18); color: var(--violet-2); } .ftr { background: rgba(34,211,238,.12); color: var(--cyan); }
.blk.sealed { background: rgba(212,255,63,.14); color: var(--lime); }
.blk.open { position: relative; flex: 1; overflow: hidden; border: 1px dashed rgba(212,255,63,.4); color: var(--text); }
.blk.open s { position: absolute; inset: 0 auto 0 0; background: rgba(212,255,63,.15); transition: width .5s var(--ease); }
.blk.open em { position: relative; font-style: normal; }
</style>
