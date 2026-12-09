<template>
  <PageHero crumb="Platform" eyebrow="Platform & architecture" title="From kernel event to explained insight." variant="platform"
            lead="OS-specific collectors feed a shared, platform-independent core: one event schema, one codec, one transport, one engine."
            note="The agent exposes the capabilities each operating system supports. It does not promise identical visibility on every platform." />
  <Sections :hide-head="['architecture']" :show="['architecture', 'platforms', 'cta']" />
</template>
<script setup>
import PageHero from '../components/PageHero.vue'
import Sections from '../components/Sections.vue'
</script>
