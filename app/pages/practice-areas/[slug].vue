<script setup lang="ts">
import { siteConfig } from '~/config/site'

const route = useRoute()
const slug = route.params.slug as string

const practiceArea = siteConfig.practiceAreas.find((area) => area.slug === slug)
const heading = practiceArea?.name ?? 'Practice Area'

useSeoMeta({
  title: `${heading} — ${siteConfig.firmName}`,
  description: practiceArea?.description ?? `${heading} at ${siteConfig.firmName}.`
})
</script>

<template>
  <div>
    <Navbar />
    <main>
      <UnderConstruction :heading="heading" />
    </main>
    <Footer />
    <FloatingChat />
  </div>
</template>
