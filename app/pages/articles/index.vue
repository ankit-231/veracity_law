<script setup lang="ts">
import { siteConfig } from '~/config/site'

useSeoMeta({
  title: `Articles — ${siteConfig.firmName}`,
  description: `Insights and updates from ${siteConfig.firmName}.`
})
</script>

<template>
  <div>
    <Navbar />
    <main>
      <UnderConstruction heading="Articles" />
    </main>
    <Footer />
    <FloatingChat />
  </div>
</template>
