<template>
  <section class="page-hero">
    <div class="grid-bg"></div>
    <div class="ph-floor" aria-hidden="true"></div>
    <div class="orb lime" style="width:40vw;height:40vw;right:-8vw;top:-12vw;opacity:.35"></div>
    <div class="orb violet" style="width:34vw;height:34vw;left:-12vw;bottom:-18vw;opacity:.4"></div>
    <div class="wrap hero-grid">
      <div>
        <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">{{ crumb }}</span></nav>
        <p class="eyebrow" v-reveal>{{ eyebrow }}</p>
        <h1 v-reveal="1">{{ title }}</h1>
        <p class="hero-sub" v-reveal="2">{{ lead }}</p>
        <p v-if="note" class="hero-note" v-reveal="3">{{ note }}</p>
      </div>
      <figure class="page-art" v-reveal="2"><EngineeringScene v-if="variant === 'engineering'" /><PageIllustration v-else :variant="variant" /></figure>
    </div>
  </section>
</template>

<script setup>
import PageIllustration from './PageIllustration.vue'
import EngineeringScene from './visuals/EngineeringScene.vue'
defineProps({ eyebrow: String, title: String, lead: String, note: String, variant: String, crumb: String })
</script>

<style scoped>
.ph-floor { position: absolute; left: -25%; right: -25%; bottom: -10%; height: 45%; pointer-events: none;
  background-image: linear-gradient(rgba(212,255,63,.16) 1px, transparent 1px), linear-gradient(90deg, rgba(212,255,63,.16) 1px, transparent 1px);
  background-size: 64px 64px; transform: perspective(520px) rotateX(64deg); transform-origin: 50% 100%;
  mask-image: linear-gradient(180deg, transparent, #000 50%, transparent); opacity: .22; }
@keyframes phfloor { to { background-position: 0 64px, 0 0; } }
.page-art { position: relative; }
@media (prefers-reduced-motion: reduce) { .ph-floor { animation: none; } }
</style>
