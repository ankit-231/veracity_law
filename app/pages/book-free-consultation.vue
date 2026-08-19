<script setup lang="ts">
import { siteConfig } from '~/config/site'

useSeoMeta({
  title: `Book a Free Consultation — ${siteConfig.firmName}`,
  description: `Schedule a free initial consultation with ${siteConfig.firmName}. ${siteConfig.consultationPromise}.`
})
</script>

<template>
  <div>
    <Navbar />
    <main>
      <section class="bg-bg px-5 py-12 md:px-16 md:py-24">
        <div class="mx-auto mb-11 max-w-[640px] text-center">
          <h1 class="font-heading text-charcoal mb-3 text-[34px]">Book a Free Consultation</h1>
          <p class="text-ink-muted m-0 text-base">Your first consultation with {{ siteConfig.firmName }} is free.</p>
        </div>
        <div class="mx-auto max-w-[640px]">
          <ConsultationForm />
        </div>
      </section>
    </main>
    <Footer />
    <FloatingChat />
  </div>
</template>
