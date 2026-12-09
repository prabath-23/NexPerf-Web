<template>
  <PageHero crumb="Solutions" eyebrow="Solutions" title="Four product lines on shared infrastructure." variant="solutions"
            lead="NexPerf Security, Data, Observe and Intelligence, available self-hosted or as a managed cloud, from Community to Enterprise." />
  <Sections :hide-head="['solutions']" :show="['solutions', 'cta']" />
</template>
<script setup>
import PageHero from '../components/PageHero.vue'
import Sections from '../components/Sections.vue'
</script>
