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
  <section
    class="bg-charcoal relative min-h-[560px] overflow-hidden [aspect-ratio:16/7]"
    aria-roledescription="carousel"
    aria-label="Featured practice areas"
  >
    <button
      type="button"
      class="absolute top-1/2 left-4 z-10 h-10 w-10 -translate-y-1/2 cursor-pointer border-none bg-black/30 text-2xl text-white"
      aria-label="Previous slide"
      @click="prev"
    >
      ‹
    </button>
    <button
      type="button"
      class="absolute top-1/2 right-4 z-10 h-10 w-10 -translate-y-1/2 cursor-pointer border-none bg-black/30 text-2xl text-white"
      aria-label="Next slide"
      @click="next"
    >
      ›
    </button>

    <TransitionGroup name="hero-fade" tag="div" class="relative h-full w-full">
      <div
        v-for="(slide, index) in siteConfig.heroSlides"
        v-show="index === activeIndex"
        :key="slide.id"
        class="absolute inset-0 flex flex-col items-center justify-center px-6 py-16 text-center md:px-16"
        role="group"
        :aria-roledescription="'slide'"
        :aria-label="`${index + 1} of ${siteConfig.heroSlides.length}`"
      >
        <div class="text-brass mb-4 text-[13px] font-semibold tracking-[0.1em] uppercase">{{ slide.eyebrow }}</div>
        <h1
          v-if="index === 0"
          class="font-heading mb-5 max-w-[800px] text-[26px] leading-[1.2] text-white md:text-[50px] md:leading-[1.15]"
        >
          {{ slide.headline }}
        </h1>
        <p
          v-else
          class="font-heading mb-5 max-w-[800px] text-[26px] leading-[1.2] text-white md:text-[50px] md:leading-[1.15]"
          role="heading"
          aria-level="2"
        >
          {{ slide.headline }}
        </p>
        <p class="mb-8 max-w-[520px] text-sm leading-relaxed text-[#c9c6c0] md:text-[17px]">{{ slide.body }}</p>
        <div class="flex items-center gap-4">
          <NuxtLink
            to="/book-free-consultation"
            class="animate-pulse-brass bg-brass border-none px-[26px] py-[14px] text-[15px] font-bold text-white no-underline"
          >
            Book Free Consultation
          </NuxtLink>
          <a v-if="slide.callLinkEnabled" :href="contactLinks.phoneHref" class="text-[15px] text-white underline">
            Or Call Us — {{ siteConfig.phone }}
          </a>
          <span v-else class="text-[15px] text-white"> Or Call Us — {{ siteConfig.phone }} </span>
        </div>
      </div>
    </TransitionGroup>

    <div class="absolute right-0 bottom-6 left-0 flex justify-center gap-[10px]" role="tablist" aria-label="Slides">
      <button
        v-for="(slide, index) in siteConfig.heroSlides"
        :key="slide.id"
        type="button"
        class="h-2 w-2 cursor-pointer rounded-full border-none p-0"
        :class="index === activeIndex ? 'bg-brass' : 'bg-[#dcc9ac]'"
        role="tab"
        :aria-selected="index === activeIndex"
        :aria-label="`Go to slide ${index + 1}`"
        @click="select(index)"
      />
    </div>
  </section>
</template>

<style scoped>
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
</style>
