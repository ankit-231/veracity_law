<script setup lang="ts">
import { siteConfig } from '~/config/site'
</script>

<template>
  <section class="trust-strip" aria-label="Firm statistics">
    <div v-for="stat in siteConfig.stats" :key="stat.label" class="trust-strip__item">
      <div class="trust-strip__value">{{ stat.value }}</div>
      <div class="trust-strip__label">{{ stat.label }}</div>
    </div>
  </section>
</template>

<style scoped>
.trust-strip {
  display: flex;
  justify-content: space-around;
  flex-wrap: wrap;
  padding: 40px 64px;
  background: var(--charcoal);
}

.trust-strip__item {
  text-align: center;
  color: #fff;
}

.trust-strip__value {
  font-family: 'Zilla Slab', serif;
  font-size: 32px;
  color: var(--brass);
}

.trust-strip__label {
  font-size: 13px;
  color: #b3afa7;
  margin-top: 6px;
}

@media (max-width: 900px) {
  .trust-strip {
    padding: 32px 20px;
    gap: 24px;
  }
}
</style>
