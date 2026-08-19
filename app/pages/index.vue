<script setup lang="ts">
import { siteConfig } from '~/config/site'

const canonicalUrl = `${siteConfig.url}/`

useSeoMeta({
  title: `${siteConfig.firmName} — ${siteConfig.tagline}`,
  description: siteConfig.description,
  ogTitle: `${siteConfig.firmName} — ${siteConfig.tagline}`,
  ogDescription: siteConfig.description,
  ogType: 'website',
  ogUrl: canonicalUrl,
  ogImage: `${canonicalUrl}images/firm-exterior-placeholder.svg`,
  twitterCard: 'summary_large_image',
  twitterTitle: `${siteConfig.firmName} — ${siteConfig.tagline}`,
  twitterDescription: siteConfig.description
})

useHead({
  link: [{ rel: 'canonical', href: canonicalUrl }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'LegalService',
        name: siteConfig.firmName,
        description: siteConfig.description,
        telephone: siteConfig.phone,
        email: siteConfig.email,
        url: canonicalUrl,
        address: {
          '@type': 'PostalAddress',
          streetAddress: siteConfig.address.line1,
          addressLocality: siteConfig.address.line2,
          addressCountry: siteConfig.address.country
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: siteConfig.geo.latitude,
          longitude: siteConfig.geo.longitude
        },
        openingHours: siteConfig.openingHours.weekdays,
        sameAs: siteConfig.socialLinks.map((link) => link.url)
      })
    }
  ]
})
</script>

<template>
  <div>
    <Navbar />
    <main>
      <HeroCarousel />
      <FirmIntro />
      <TrustStrip />
      <PracticeAreas />
      <section id="contact" class="bg-charcoal px-5 py-12 md:px-16 md:py-24">
        <div class="mx-auto mb-11 max-w-[640px] text-center">
          <div class="text-brass mb-3.5 text-[13px] font-semibold tracking-[0.1em] uppercase">Get Started</div>
          <h2 class="font-heading mb-3 text-[34px] text-white">Book a Free Consultation</h2>
          <p class="m-0 text-base text-[#b3afa7]">Tell us briefly about your situation. We respond within one business day.</p>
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
