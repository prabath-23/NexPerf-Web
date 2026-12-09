<template>
  <PageHero crumb="Engineering" eyebrow="How it’s built" title="Engineered to be measured, reviewed and verified." variant="engineering"
            lead="Every change is specified, reviewed, tested and benchmarked before it merges, and every significant decision is recorded." />
  <Sections :show="['engineering', 'cta']" />
</template>
<script setup>
import PageHero from '../components/PageHero.vue'
import Sections from '../components/Sections.vue'
</script>
