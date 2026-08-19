<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { contactLinks } from '~/config/contactLinks'

const mapEmbedSrc = `${contactLinks.mapsHref}&output=embed`

const connectLinks = [
  { label: 'Call', href: contactLinks.phoneHref, icon: '📞', newTab: false },
  { label: 'WhatsApp', href: contactLinks.whatsappHref, icon: '💬', newTab: true },
  { label: 'Viber', href: contactLinks.viberHref, icon: '☎️', newTab: true },
  { label: 'Email', href: contactLinks.emailHref, icon: '✉️', newTab: true }
]
</script>

<template>
  <footer class="bg-charcoal2 px-5 pt-16 pb-8 text-[#b3afa7] md:px-16 md:pt-[72px]">
    <div class="grid grid-cols-2 gap-10 border-b border-[#333] pb-12 md:grid-cols-[1.3fr_1fr_1fr_1.3fr]">
      <div class="col-span-2 md:col-span-1">
        <div class="font-heading mb-4 text-xl font-bold text-white">{{ siteConfig.wordmark }}</div>
        <address class="text-sm leading-[1.8] not-italic">
          {{ siteConfig.address.line1 }}<br />
          {{ siteConfig.address.line2 }}<br />
          {{ siteConfig.address.line3 }}<br /><br />
          <a :href="contactLinks.phoneHref" class="text-inherit no-underline hover:text-inherit">{{ siteConfig.phone }}</a
          ><br />
          <a :href="contactLinks.emailHref" class="text-inherit no-underline hover:text-inherit">{{ siteConfig.email }}</a>
        </address>
      </div>

      <div>
        <div class="mb-4 text-sm font-semibold text-white">Quick Links</div>
        <ul class="m-0 flex list-none flex-col gap-2.5 p-0 text-sm">
          <li v-for="link in siteConfig.quickLinks" :key="link.href">
            <a :href="link.href" class="text-inherit no-underline hover:text-inherit">{{ link.label }}</a>
          </li>
        </ul>
      </div>

      <div>
        <div class="mb-4 text-sm font-semibold text-white">Practice Areas</div>
        <ul class="m-0 flex list-none flex-col gap-2.5 p-0 text-sm">
          <li v-for="area in siteConfig.practiceAreas" :key="area.id">
            <a :href="`/practice-areas/${area.slug}`" class="text-inherit no-underline hover:text-inherit">{{
              area.name
            }}</a>
          </li>
        </ul>
      </div>

      <div class="col-span-2 md:col-span-1">
        <div class="mb-4 text-sm font-semibold text-white">Office Hours</div>
        <p class="mb-5 text-sm leading-[1.8]">{{ siteConfig.openingHours.weekdays }}<br />{{ siteConfig.openingHours.weekend }}</p>

        <div class="mb-3 text-sm font-semibold text-white">Connect Via</div>
        <div class="flex gap-2.5">
          <a
            v-for="link in connectLinks"
            :key="link.label"
            :href="link.href"
            :target="link.newTab ? '_blank' : undefined"
            :rel="link.newTab ? 'noopener noreferrer' : undefined"
            :aria-label="link.label"
            class="flex h-9 w-9 items-center justify-center bg-[#333] text-[15px] no-underline"
          >
            {{ link.icon }}
          </a>
        </div>
      </div>
    </div>

    <div class="pt-8">
      <iframe
        class="h-[180px] w-full border-0"
        :src="mapEmbedSrc"
        title="Office location map"
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
      />
      <a
        :href="contactLinks.mapsHref"
        target="_blank"
        rel="noopener noreferrer"
        class="mb-6 mt-2 inline-block text-[13px] text-[#b3afa7] underline hover:text-white"
      >
        View on Google Maps
      </a>
      <p class="m-0 text-center text-[13px] text-[#8a867f]">© {{ new Date().getFullYear() }} {{ siteConfig.firmName }}. All rights reserved.</p>
    </div>
  </footer>
</template>
