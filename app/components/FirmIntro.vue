<script setup lang="ts">
import { siteConfig } from '~/config/site'
</script>

<template>
  <section id="about" class="firm-intro">
    <div class="firm-intro__copy">
      <div class="firm-intro__eyebrow">About {{ siteConfig.firmName }}</div>
      <h2 class="firm-intro__heading">A Kathmandu Firm Built on Precision and Trust</h2>
      <p class="firm-intro__paragraph">{{ siteConfig.description }}</p>
      <p class="firm-intro__paragraph">
        We combine meticulous preparation with clear, direct communication — because good counsel should never leave
        you guessing.
      </p>
    </div>
    <div class="firm-intro__image">
      <NuxtImg
        src="/images/firm-exterior-placeholder.svg"
        :alt="`${siteConfig.firmName} office in Kathmandu`"
        width="500"
        height="360"
      />
    </div>
  </section>
</template>

<style scoped>
.firm-intro {
  display: flex;
  gap: 64px;
  align-items: center;
  padding: 100px 64px;
  background: var(--surface);
}

.firm-intro__copy {
  flex: 1;
  order: 2;
}

.firm-intro__image {
  flex: 1;
  order: 1;
}

.firm-intro__image :deep(img) {
  width: 100%;
  height: auto;
  display: block;
}

.firm-intro__eyebrow {
  color: var(--brass);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  margin-bottom: 14px;
}

.firm-intro__heading {
  color: var(--charcoal);
  font-size: 34px;
  line-height: 1.25;
  margin: 0 0 20px;
}

.firm-intro__paragraph {
  color: var(--ink-muted);
  font-size: 16px;
  line-height: 1.75;
  margin: 0 0 16px;
}

.firm-intro__paragraph:last-child {
  margin-bottom: 0;
}

@media (max-width: 900px) {
  .firm-intro {
    flex-direction: column;
    padding: 48px 20px;
  }

  .firm-intro__copy,
  .firm-intro__image {
    order: initial;
  }
}
</style>
