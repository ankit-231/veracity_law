<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { contactLinks } from '~/config/contactLinks'

const mapEmbedSrc = `https://www.google.com/maps?q=${siteConfig.geo.latitude},${siteConfig.geo.longitude}&output=embed`

const connectLinks = [
  { label: 'Call', href: contactLinks.phoneHref, icon: '📞' },
  { label: 'WhatsApp', href: contactLinks.whatsappHref, icon: '💬' },
  { label: 'Viber', href: contactLinks.viberHref, icon: '☎️' },
  { label: 'Email', href: contactLinks.emailHref, icon: '✉️' }
]
</script>

<template>
  <footer class="footer">
    <div class="footer__grid">
      <div>
        <div class="footer__wordmark">{{ siteConfig.wordmark }}</div>
        <address class="footer__address">
          {{ siteConfig.address.line1 }}<br />
          {{ siteConfig.address.line2 }}<br />
          {{ siteConfig.address.line3 }}<br /><br />
          <a :href="contactLinks.phoneHref">{{ siteConfig.phone }}</a
          ><br />
          <a :href="contactLinks.emailHref">{{ siteConfig.email }}</a>
        </address>
      </div>

      <div>
        <div class="footer__heading">Quick Links</div>
        <ul class="footer__links">
          <li v-for="link in siteConfig.quickLinks" :key="link.href">
            <a :href="link.href">{{ link.label }}</a>
          </li>
        </ul>
      </div>

      <div>
        <div class="footer__heading">Practice Areas</div>
        <ul class="footer__links">
          <li v-for="area in siteConfig.practiceAreas" :key="area.id">
            <a :href="`/practice-areas/${area.slug}`">{{ area.name }}</a>
          </li>
        </ul>
      </div>

      <div>
        <div class="footer__heading">Office Hours</div>
        <p class="footer__hours">{{ siteConfig.openingHours.weekdays }}<br />{{ siteConfig.openingHours.weekend }}</p>

        <div class="footer__heading">Connect Via</div>
        <div class="footer__connect">
          <a v-for="link in connectLinks" :key="link.label" :href="link.href" :aria-label="link.label" class="footer__connect-icon">
            {{ link.icon }}
          </a>
        </div>
      </div>
    </div>

    <div class="footer__bottom">
      <iframe
        class="footer__map"
        :src="mapEmbedSrc"
        title="Office location map"
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
      />
      <p class="footer__copyright">© {{ new Date().getFullYear() }} {{ siteConfig.firmName }}. All rights reserved.</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: var(--charcoal2);
  color: #b3afa7;
  padding: 72px 64px 32px;
}

.footer__grid {
  display: grid;
  grid-template-columns: 1.3fr 1fr 1fr 1.3fr;
  gap: 40px;
  padding-bottom: 48px;
  border-bottom: 1px solid #333;
}

.footer__wordmark {
  font-family: 'Zilla Slab', serif;
  font-weight: 700;
  font-size: 20px;
  color: #fff;
  margin-bottom: 16px;
}

.footer__address {
  font-style: normal;
  font-size: 14px;
  line-height: 1.8;
}

.footer__address a {
  color: inherit;
  text-decoration: none;
}

.footer__heading {
  color: #fff;
  font-weight: 600;
  font-size: 14px;
  margin-bottom: 16px;
}

.footer__links {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 14px;
}

.footer__links a {
  color: inherit;
  text-decoration: none;
}

.footer__hours {
  font-size: 14px;
  line-height: 1.8;
  margin: 0 0 20px;
}

.footer__connect {
  display: flex;
  gap: 10px;
}

.footer__connect-icon {
  width: 36px;
  height: 36px;
  background: #333;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 15px;
  text-decoration: none;
}

.footer__bottom {
  padding-top: 32px;
}

.footer__map {
  width: 100%;
  height: 180px;
  border: 0;
  margin-bottom: 24px;
}

.footer__copyright {
  text-align: center;
  font-size: 13px;
  color: #8a867f;
  margin: 0;
}

@media (max-width: 900px) {
  .footer {
    padding: 48px 20px 24px;
  }

  .footer__grid {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
