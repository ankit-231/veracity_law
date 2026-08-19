<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { contactLinks } from '~/config/contactLinks'

const activeIndex = ref(0)
let timer: ReturnType<typeof setInterval> | undefined

const AUTO_ADVANCE_MS = 6000

function goTo(index: number) {
  activeIndex.value = index
}

function restartTimer() {
  if (timer) clearInterval(timer)
  timer = setInterval(() => {
    activeIndex.value = (activeIndex.value + 1) % siteConfig.heroSlides.length
  }, AUTO_ADVANCE_MS)
}

function next() {
  activeIndex.value = (activeIndex.value + 1) % siteConfig.heroSlides.length
  restartTimer()
}

function prev() {
  activeIndex.value = (activeIndex.value - 1 + siteConfig.heroSlides.length) % siteConfig.heroSlides.length
  restartTimer()
}

function select(index: number) {
  goTo(index)
  restartTimer()
}

onMounted(restartTimer)
onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
})
</script>

<template>
  <section class="hero" aria-roledescription="carousel" aria-label="Featured practice areas">
    <button type="button" class="hero__arrow hero__arrow--prev" aria-label="Previous slide" @click="prev">‹</button>
    <button type="button" class="hero__arrow hero__arrow--next" aria-label="Next slide" @click="next">›</button>

    <TransitionGroup name="hero-fade" tag="div" class="hero__track">
      <div
        v-for="(slide, index) in siteConfig.heroSlides"
        v-show="index === activeIndex"
        :key="slide.id"
        class="hero__slide"
        role="group"
        :aria-roledescription="'slide'"
        :aria-label="`${index + 1} of ${siteConfig.heroSlides.length}`"
      >
        <div class="hero__eyebrow">{{ slide.eyebrow }}</div>
        <h1 v-if="index === 0" class="hero__headline">{{ slide.headline }}</h1>
        <p v-else class="hero__headline" role="heading" aria-level="2">{{ slide.headline }}</p>
        <p class="hero__body">{{ slide.body }}</p>
        <div class="hero__cta-row">
          <NuxtLink to="/book-free-consultation" class="hero__cta pulse-cta">Book Free Consultation</NuxtLink>
          <a v-if="slide.callLinkEnabled" :href="contactLinks.phoneHref" class="hero__call-link">
            Or Call Us — {{ siteConfig.phone }}
          </a>
          <span v-else class="hero__call-text">Or Call Us — {{ siteConfig.phone }}</span>
        </div>
      </div>
    </TransitionGroup>

    <div class="hero__dots" role="tablist" aria-label="Slides">
      <button
        v-for="(slide, index) in siteConfig.heroSlides"
        :key="slide.id"
        type="button"
        class="hero__dot"
        role="tab"
        :aria-selected="index === activeIndex"
        :aria-label="`Go to slide ${index + 1}`"
        :class="{ 'hero__dot--active': index === activeIndex }"
        @click="select(index)"
      />
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: 560px;
  overflow: hidden;
  background: var(--charcoal);
  aspect-ratio: 16 / 7;
}

.hero__track {
  position: relative;
  height: 100%;
  width: 100%;
}

.hero__slide {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 64px;
}

.hero-fade-enter-active,
.hero-fade-leave-active {
  transition: opacity 0.35s ease;
}

.hero-fade-enter-from,
.hero-fade-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .hero-fade-enter-active,
  .hero-fade-leave-active {
    transition: none;
  }
}

.hero__eyebrow {
  color: var(--brass);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  margin-bottom: 16px;
}

.hero__headline {
  font-family: 'Zilla Slab', serif;
  color: #fff;
  font-size: 50px;
  line-height: 1.15;
  margin: 0 0 20px;
  max-width: 800px;
}

.hero__body {
  color: #c9c6c0;
  font-size: 17px;
  line-height: 1.6;
  margin: 0 0 32px;
  max-width: 520px;
}

.hero__cta-row {
  display: flex;
  gap: 16px;
  align-items: center;
}

.hero__cta {
  background: var(--brass);
  color: #fff;
  border: none;
  padding: 14px 26px;
  font-size: 15px;
  font-weight: 700;
  text-decoration: none;
}

.hero__call-link {
  color: #fff;
  font-size: 15px;
  text-decoration: underline;
}

.hero__call-text {
  color: #fff;
  font-size: 15px;
}

.hero__arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 10;
  background: rgba(0, 0, 0, 0.3);
  color: #fff;
  border: none;
  width: 40px;
  height: 40px;
  font-size: 22px;
  cursor: pointer;
}

.hero__arrow--prev {
  left: 16px;
}

.hero__arrow--next {
  right: 16px;
}

.hero__dots {
  position: absolute;
  bottom: 24px;
  left: 0;
  right: 0;
  display: flex;
  justify-content: center;
  gap: 10px;
}

.hero__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #dcc9ac;
  border: none;
  padding: 0;
  cursor: pointer;
}

.hero__dot--active {
  background: var(--brass);
}

@media (max-width: 900px) {
  .hero__slide {
    padding: 48px 24px;
  }

  .hero__headline {
    font-size: 26px;
  }

  .hero__body {
    font-size: 14px;
  }
}
</style>
