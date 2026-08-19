<script setup lang="ts">
defineProps<{
  heading: string
}>()
</script>

<template>
  <section class="under-construction">
    <h1 class="under-construction__heading">{{ heading }}</h1>
    <p class="under-construction__body">This page is under construction. Please check back soon.</p>
  </section>
</template>

<style scoped>
.under-construction {
  padding: 120px 64px;
  text-align: center;
  background: var(--bg);
}

.under-construction__heading {
  color: var(--charcoal);
  font-size: 34px;
  margin: 0 0 12px;
}

.under-construction__body {
  color: var(--ink-muted);
  font-size: 16px;
  margin: 0;
}

@media (max-width: 900px) {
  .under-construction {
    padding: 64px 20px;
  }
}
</style>
