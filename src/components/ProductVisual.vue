<template>
  <figure class="pv" :aria-label="`Concept illustration of ${label}`">
    <div class="win">
      <div class="bar"><i></i><i></i><i></i><span>{{ label.toLowerCase() }}</span><b><em></em>concept</b></div>
      <div class="body" aria-hidden="true">
        <component :is="scenes[slug]" />
      </div>
    </div>
    <figcaption>Concept</figcaption>
  </figure>
</template>

<script setup>
import AgentScene from './visuals/AgentScene.vue'
import ProcessorScene from './visuals/ProcessorScene.vue'
import CodecScene from './visuals/CodecScene.vue'
import TransportScene from './visuals/TransportScene.vue'
import EngineScene from './visuals/EngineScene.vue'
import StudioScene from './visuals/StudioScene.vue'
import ConsoleScene from './visuals/ConsoleScene.vue'
import IntelligenceScene from './visuals/IntelligenceScene.vue'
import ExecLabScene from './visuals/ExecLabScene.vue'
import BenchScene from './visuals/BenchScene.vue'

defineProps({ slug: { type: String, required: true }, label: { type: String, required: true } })
const scenes = {
  agent: AgentScene, processor: ProcessorScene, codec: CodecScene, transport: TransportScene, engine: EngineScene,
  studio: StudioScene, console: ConsoleScene, intelligence: IntelligenceScene, 'execution-lab': ExecLabScene, bench: BenchScene,
}
</script>

<style scoped>
.pv { margin: 0; }
.win { position: relative; border-radius: 22px; background: #07070a; border: 1px solid rgba(255,255,255,.1); overflow: hidden; box-shadow: 0 50px 120px -30px rgba(0,0,0,.9), 0 0 90px -30px rgba(212,255,63,.25); }
.win::before { content: ""; position: absolute; inset: -1px; border-radius: inherit; padding: 1px; background: conic-gradient(from var(--a, 0deg), transparent 70%, #d4ff3f 85%, transparent); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask-composite: exclude; pointer-events: none; }
@property --a { syntax: "<angle>"; inherits: false; initial-value: 0deg; }
@keyframes border { to { --a: 360deg; } }
.bar { display: flex; align-items: center; gap: .45rem; padding: .85rem 1.1rem; border-bottom: 1px solid rgba(255,255,255,.07); font-family: var(--mono); font-size: .74rem; color: var(--text-3); }
.bar i { width: .6rem; height: .6rem; border-radius: 50%; background: #26262e; }
.bar span { margin-left: .6rem; }
.bar b { margin-left: auto; display: inline-flex; gap: .4rem; align-items: center; font-weight: 500; color: var(--lime); text-transform: uppercase; letter-spacing: .1em; font-size: .66rem; }
.bar b em { width: .42rem; height: .42rem; border-radius: 50%; background: var(--lime); box-shadow: 0 0 10px var(--lime); animation: blink 1.4s infinite; }
@keyframes blink { 50% { opacity: .2; } }
.body { contain: layout paint; padding: clamp(.9rem, 2.2vh, 1.4rem); height: clamp(360px, 46vh, 420px); overflow: hidden; display: flex; flex-direction: column; gap: 1.1rem; font-family: var(--mono); font-size: .8rem; color: var(--text-2); }
.body :deep(.foot) { margin: auto 0 0; padding-top: .8rem; border-top: 1px dashed rgba(255,255,255,.08); font-size: .72rem; color: var(--text-3); text-transform: lowercase; }
.body :deep(.foot b) { color: var(--lime); font-weight: 500; }
.full { width: 100%; height: auto; }
figcaption { margin-top: .8rem; }
@media (prefers-reduced-motion: reduce) { .pv :deep(*) { animation: none !important; } }
</style>
