<script setup lang="ts">
defineProps<{
  heading: string
}>()
</script>

<template>
  <section class="bg-bg px-5 py-16 text-center md:px-16 md:py-[120px]">
    <h1 class="font-heading text-charcoal mb-3 text-[34px]">{{ heading }}</h1>
    <p class="text-ink-muted m-0 text-base">This page is under construction. Please check back soon.</p>
  </section>
</template>
