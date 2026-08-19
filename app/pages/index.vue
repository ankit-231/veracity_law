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
      <section id="contact" class="consultation-section">
        <div class="consultation-section__intro">
          <div class="consultation-section__eyebrow">Get Started</div>
          <h2 class="consultation-section__heading">Book a Free Consultation</h2>
          <p class="consultation-section__body">Tell us briefly about your situation. We respond within one business day.</p>
        </div>
        <div class="consultation-section__form">
          <ConsultationForm />
        </div>
      </section>
    </main>
    <Footer />
    <FloatingChat />
  </div>
</template>

<style scoped>
.consultation-section {
  padding: 100px 64px;
  background: var(--charcoal);
}

.consultation-section__intro {
  max-width: 640px;
  margin: 0 auto 44px;
  text-align: center;
}

.consultation-section__eyebrow {
  color: var(--brass);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  margin-bottom: 14px;
}

.consultation-section__heading {
  color: #fff;
  font-size: 34px;
  margin: 0 0 12px;
}

.consultation-section__body {
  color: #b3afa7;
  font-size: 16px;
  margin: 0;
}

.consultation-section__form {
  max-width: 640px;
  margin: 0 auto;
}

@media (max-width: 900px) {
  .consultation-section {
    padding: 48px 20px;
  }
}
</style>
