<template>
  <div class="marquee" aria-hidden="true">
    <div class="track" :style="{ animationDuration: speed + 's' }">
      <template v-for="k in 2" :key="k">
        <span v-for="it in items" :key="k + it"><i></i>{{ it }}</span>
      </template>
    </div>
  </div>
</template>
<script setup>
defineProps({ items: { type: Array, required: true }, speed: { type: Number, default: 60 } })
</script>
<style scoped>
.marquee { overflow: hidden; border-block: 1px solid var(--line); padding: 1.25rem 0; mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent); }
.track { display: flex; width: max-content; gap: 2.6rem; animation: slide linear infinite; }
.marquee:hover .track { animation-play-state: paused; }
span { display: inline-flex; align-items: center; gap: .9rem; font-family: var(--display); font-size: clamp(1.1rem, 2vw, 1.5rem); font-weight: 500; letter-spacing: -.02em; color: var(--text-2); white-space: nowrap; }
i { width: .45rem; height: .45rem; transform: rotate(45deg); background: var(--lime); }
@keyframes slide { to { transform: translateX(-50%); } }
</style>
