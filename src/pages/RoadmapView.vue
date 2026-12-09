<template>
  <PageHero crumb="Roadmap" eyebrow="Roadmap" title="From foundations to commercial maturity." variant="roadmap"
            lead="NexPerf is being rebuilt from scratch. The v1 macOS app is archived; six phases take the ecosystem from engineering foundations to enterprise readiness."
            :note="roadmapNote" />
  <Sections :hide-head="['roadmap']" :show="['roadmap', 'cta']" />
</template>
<script setup>
import PageHero from '../components/PageHero.vue'
import Sections from '../components/Sections.vue'
import { roadmapNote } from '../data/nexperf.js'
</script>
