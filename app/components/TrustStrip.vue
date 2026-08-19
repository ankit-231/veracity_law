<script setup lang="ts">
import { siteConfig } from '~/config/site'
</script>

<template>
  <section class="bg-charcoal flex flex-wrap justify-around gap-6 px-5 py-8 md:px-16" aria-label="Firm statistics">
    <div v-for="stat in siteConfig.stats" :key="stat.label" class="text-center text-white">
      <div class="font-heading text-brass text-[32px]">{{ stat.value }}</div>
      <div class="mt-1.5 text-[13px] text-[#b3afa7]">{{ stat.label }}</div>
    </div>
  </section>
</template>
