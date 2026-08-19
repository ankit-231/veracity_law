<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { contactLinks } from '~/config/contactLinks'

const mobileMenuOpen = ref(false)

function closeMenu() {
  mobileMenuOpen.value = false
}
</script>

<template>
  <div class="bg-charcoal2 text-brass-light flex flex-wrap items-center justify-between gap-4 px-5 py-2 text-[13px] md:px-16">
    <div class="flex gap-6">
      <a :href="contactLinks.phoneHref" class="text-inherit no-underline hover:text-inherit">{{ siteConfig.phone }}</a>
      <a :href="contactLinks.emailHref" class="text-inherit no-underline hover:text-inherit">{{ siteConfig.email }}</a>
    </div>
    <div class="text-brass font-semibold">{{ siteConfig.consultationPromise }}</div>
  </div>

  <header class="border-line flex items-center justify-between gap-6 border-b bg-surface px-5 py-4 md:px-16 md:py-5">
    <NuxtLink to="/" class="font-heading text-charcoal text-2xl font-bold no-underline" @click="closeMenu">
      {{ siteConfig.wordmark }}
    </NuxtLink>

    <nav class="hidden gap-9 text-[15px] font-medium md:flex" aria-label="Primary">
      <a
        v-for="link in siteConfig.navLinks"
        :key="link.href"
        :href="link.href"
        class="text-ink no-underline hover:text-ink"
      >
        {{ link.label }}
      </a>
    </nav>

    <NuxtLink
      to="/book-free-consultation"
      class="animate-pulse-brass border-brass bg-charcoal relative shrink-0 whitespace-nowrap border-[1.5px] px-[22px] py-3 text-sm font-semibold text-white no-underline hover:bg-[#333]"
    >
      Book Free Consultation
    </NuxtLink>

    <button
      class="text-charcoal block cursor-pointer border-none bg-transparent text-2xl md:hidden"
      type="button"
      :aria-expanded="mobileMenuOpen"
      aria-controls="mobile-nav"
      aria-label="Toggle menu"
      @click="mobileMenuOpen = !mobileMenuOpen"
    >
      ☰
    </button>
  </header>

  <nav
    v-if="mobileMenuOpen"
    id="mobile-nav"
    class="border-line flex flex-col gap-3 border-b bg-surface px-5 py-3 md:hidden"
    aria-label="Primary mobile"
  >
    <a
      v-for="link in siteConfig.navLinks"
      :key="link.href"
      :href="link.href"
      class="text-ink text-[15px] font-medium no-underline"
      @click="closeMenu"
    >
      {{ link.label }}
    </a>
  </nav>
</template>
