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
      <section class="booking">
        <div class="booking__intro">
          <h1 class="booking__heading">Book a Free Consultation</h1>
          <p class="booking__body">Your first consultation with {{ siteConfig.firmName }} is free.</p>
        </div>
        <div class="booking__form">
          <ConsultationForm />
        </div>
      </section>
    </main>
    <Footer />
    <FloatingChat />
  </div>
</template>

<style scoped>
.booking {
  padding: 100px 64px;
  background: var(--bg);
}

.booking__intro {
  max-width: 640px;
  margin: 0 auto 44px;
  text-align: center;
}

.booking__heading {
  color: var(--charcoal);
  font-size: 34px;
  margin: 0 0 12px;
}

.booking__body {
  color: var(--ink-muted);
  font-size: 16px;
  margin: 0;
}

.booking__form {
  max-width: 640px;
  margin: 0 auto;
}

@media (max-width: 900px) {
  .booking {
    padding: 48px 20px;
  }
}
</style>
