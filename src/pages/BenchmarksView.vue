<template>
  <PageHero crumb="Engineering targets" eyebrow="Benchmarks" title="Engineering targets" variant="benchmarks"
            lead="Aspirational targets, not achieved benchmarks. To be validated by NexPerf Bench."
            note="Every major performance claim independently reproducible." />
  <Sections :hide-head="['targets']" :show="['targets', 'cta']" />
</template>
<script setup>
import PageHero from '../components/PageHero.vue'
import Sections from '../components/Sections.vue'
</script>
