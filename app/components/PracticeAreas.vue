<script setup lang="ts">
import { siteConfig } from '~/config/site'
</script>

<template>
  <section id="practice-areas" class="bg-bg px-5 py-12 md:px-16 md:py-24">
    <div class="mb-14 text-center">
      <div class="text-brass mb-3.5 text-[13px] font-semibold tracking-[0.1em] uppercase">What We Do</div>
      <h2 class="font-heading text-charcoal text-[34px]">Practice Areas</h2>
    </div>

    <div class="bg-line grid grid-cols-2 gap-[2px] md:grid-cols-4">
      <a
        v-for="area in siteConfig.practiceAreas"
        :key="area.id"
        :href="`/practice-areas/${area.slug}`"
        class="bg-surface block px-[22px] py-7 no-underline"
      >
        <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
          <rect
            v-if="area.icon === 'corporate'"
            x="4"
            y="12"
            width="28"
            height="18"
            fill="none"
            stroke="#9C6B2E"
            stroke-width="2"
          />
          <rect
            v-if="area.icon === 'corporate'"
            x="13"
            y="6"
            width="10"
            height="8"
            fill="none"
            stroke="#232323"
            stroke-width="2"
          />

          <template v-if="area.icon === 'litigation'">
            <circle cx="18" cy="18" r="14" fill="none" stroke="#9C6B2E" stroke-width="2" />
            <line x1="18" y1="8" x2="18" y2="18" stroke="#232323" stroke-width="2" />
            <line x1="18" y1="18" x2="25" y2="22" stroke="#232323" stroke-width="2" />
          </template>

          <template v-if="area.icon === 'family'">
            <circle cx="13" cy="16" r="8" fill="none" stroke="#232323" stroke-width="2" />
            <circle cx="24" cy="16" r="8" fill="none" stroke="#9C6B2E" stroke-width="2" />
          </template>

          <polygon
            v-if="area.icon === 'real-estate'"
            points="18,6 32,30 4,30"
            fill="none"
            stroke="#9C6B2E"
            stroke-width="2"
          />

          <template v-if="area.icon === 'ip'">
            <circle cx="18" cy="14" r="8" fill="none" stroke="#232323" stroke-width="2" />
            <line x1="18" y1="22" x2="18" y2="30" stroke="#9C6B2E" stroke-width="2" />
          </template>

          <template v-if="area.icon === 'immigration'">
            <circle cx="18" cy="18" r="14" fill="none" stroke="#9C6B2E" stroke-width="2" />
            <line x1="6" y1="18" x2="30" y2="18" stroke="#232323" stroke-width="1.5" />
            <ellipse cx="18" cy="18" rx="6" ry="14" fill="none" stroke="#232323" stroke-width="1.5" />
          </template>

          <template v-if="area.icon === 'labour'">
            <rect x="6" y="16" width="10" height="14" fill="none" stroke="#232323" stroke-width="2" />
            <rect x="20" y="10" width="10" height="20" fill="none" stroke="#9C6B2E" stroke-width="2" />
          </template>

          <template v-if="area.icon === 'criminal'">
            <rect x="8" y="8" width="20" height="20" fill="none" stroke="#232323" stroke-width="2" />
            <line x1="8" y1="18" x2="28" y2="18" stroke="#9C6B2E" stroke-width="2" />
          </template>
        </svg>

        <h3 class="font-heading text-charcoal my-4 mb-2 text-[17px]">{{ area.name }}</h3>
        <p class="m-0 text-sm leading-[1.55] text-[#6b665c]">{{ area.description }}</p>
      </a>
    </div>
  </section>
</template>
