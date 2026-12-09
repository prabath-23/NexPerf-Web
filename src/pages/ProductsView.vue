<template>
  <PageHero crumb="Products" eyebrow="The ecosystem" title="Ten components. One responsibility each." variant="ecosystem"
            lead="Modular like the Elastic stack. Every component has one clearly defined responsibility and can be used independently or as part of the whole ecosystem."
            note="Product names are provisional." />
  <Sections :hide-head="['ecosystem']" :show="['ecosystem', 'cta']" hide-eco-art />
</template>
<script setup>
import PageHero from '../components/PageHero.vue'
import Sections from '../components/Sections.vue'
</script>
