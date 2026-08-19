<script setup lang="ts">
import { siteConfig } from '~/config/site'
</script>

<template>
  <section id="practice-areas" class="practice-areas">
    <div class="practice-areas__heading">
      <div class="practice-areas__eyebrow">What We Do</div>
      <h2 class="practice-areas__title">Practice Areas</h2>
    </div>

    <div class="practice-areas__grid">
      <a
        v-for="area in siteConfig.practiceAreas"
        :key="area.id"
        :href="`/practice-areas/${area.slug}`"
        class="practice-areas__card"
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

        <h3 class="practice-areas__card-name">{{ area.name }}</h3>
        <p class="practice-areas__card-description">{{ area.description }}</p>
      </a>
    </div>
  </section>
</template>

<style scoped>
.practice-areas {
  padding: 100px 64px;
  background: var(--bg);
}

.practice-areas__heading {
  text-align: center;
  margin-bottom: 56px;
}

.practice-areas__eyebrow {
  color: var(--brass);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  margin-bottom: 14px;
}

.practice-areas__title {
  color: var(--charcoal);
  font-size: 34px;
  margin: 0;
}

.practice-areas__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2px;
  background: var(--line);
}

.practice-areas__card {
  background: var(--surface);
  padding: 28px 22px;
  text-decoration: none;
  display: block;
}

.practice-areas__card-name {
  color: var(--charcoal);
  font-size: 17px;
  margin: 16px 0 8px;
}

.practice-areas__card-description {
  color: #6b665c;
  font-size: 14px;
  line-height: 1.55;
  margin: 0;
}

@media (max-width: 900px) {
  .practice-areas {
    padding: 48px 20px;
  }

  .practice-areas__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
