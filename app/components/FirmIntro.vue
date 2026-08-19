<script setup lang="ts">
import { siteConfig } from '~/config/site'
</script>

<template>
  <section id="about" class="bg-surface flex flex-col items-center gap-10 px-5 py-12 md:flex-row md:gap-16 md:px-16 md:py-24">
    <div class="order-2 flex-1">
      <div class="text-brass mb-3.5 text-[13px] font-semibold tracking-[0.1em] uppercase">About {{ siteConfig.firmName }}</div>
      <h2 class="font-heading text-charcoal mb-5 text-[34px] leading-[1.25]">A Kathmandu Firm Built on Precision and Trust</h2>
      <p class="text-ink-muted mb-4 text-base leading-[1.75]">{{ siteConfig.description }}</p>
      <p class="text-ink-muted text-base leading-[1.75]">
        We combine meticulous preparation with clear, direct communication — because good counsel should never leave
        you guessing.
      </p>
    </div>
    <div class="order-1 flex-1">
      <NuxtImg
        src="/images/firm-exterior-placeholder.svg"
        :alt="`${siteConfig.firmName} office in Kathmandu`"
        width="500"
        height="360"
        class="block h-auto w-full"
      />
    </div>
  </section>
</template>
