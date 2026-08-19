<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { contactLinks } from '~/config/contactLinks'

const mobileMenuOpen = ref(false)

function closeMenu() {
  mobileMenuOpen.value = false
}
</script>

<template>
  <div class="utility-bar">
    <div class="utility-bar__contacts">
      <a :href="contactLinks.phoneHref">{{ siteConfig.phone }}</a>
      <a :href="contactLinks.emailHref">{{ siteConfig.email }}</a>
    </div>
    <div class="utility-bar__promise">{{ siteConfig.consultationPromise }}</div>
  </div>

  <header class="navbar">
    <NuxtLink to="/" class="navbar__wordmark" @click="closeMenu">{{ siteConfig.wordmark }}</NuxtLink>

    <nav class="navbar__nav navbar__nav--desktop" aria-label="Primary">
      <a v-for="link in siteConfig.navLinks" :key="link.href" :href="link.href">
        {{ link.label }}
      </a>
    </nav>

    <NuxtLink to="/book-free-consultation" class="navbar__cta pulse-cta">Book Free Consultation</NuxtLink>

    <button
      class="navbar__hamburger"
      type="button"
      :aria-expanded="mobileMenuOpen"
      aria-controls="mobile-nav"
      aria-label="Toggle menu"
      @click="mobileMenuOpen = !mobileMenuOpen"
    >
      ☰
    </button>
  </header>

  <nav v-if="mobileMenuOpen" id="mobile-nav" class="navbar__nav--mobile" aria-label="Primary mobile">
    <a v-for="link in siteConfig.navLinks" :key="link.href" :href="link.href" @click="closeMenu">
      {{ link.label }}
    </a>
  </nav>
</template>

<style scoped>
.utility-bar {
  background: var(--charcoal2);
  color: var(--brasslt);
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 64px;
  font-size: 13px;
  gap: 16px;
  flex-wrap: wrap;
}

.utility-bar__contacts {
  display: flex;
  gap: 24px;
}

.utility-bar__contacts a {
  color: inherit;
  text-decoration: none;
}

.utility-bar__promise {
  color: var(--brass);
  font-weight: 600;
}

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 64px;
  background: var(--surface);
  border-bottom: 1px solid var(--line);
  gap: 24px;
}

.navbar__wordmark {
  font-family: 'Zilla Slab', serif;
  font-weight: 700;
  font-size: 24px;
  color: var(--charcoal);
  text-decoration: none;
}

.navbar__nav--desktop {
  display: flex;
  gap: 36px;
  font-size: 15px;
  font-weight: 500;
}

.navbar__nav--desktop a {
  color: var(--ink);
  text-decoration: none;
}

.navbar__cta {
  position: relative;
  background: var(--charcoal);
  color: #fff;
  border: 1.5px solid var(--brass);
  padding: 12px 22px;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
}

.navbar__cta:hover {
  background: #333;
}

.navbar__hamburger {
  display: none;
  background: none;
  border: none;
  font-size: 22px;
  color: var(--charcoal);
  cursor: pointer;
}

.navbar__nav--mobile {
  display: none;
}

@media (max-width: 900px) {
  .utility-bar {
    padding: 8px 20px;
  }

  .navbar {
    padding: 16px 20px;
  }

  .navbar__nav--desktop {
    display: none;
  }

  .navbar__hamburger {
    display: block;
  }

  .navbar__nav--mobile {
    display: flex;
    flex-direction: column;
    background: var(--surface);
    border-bottom: 1px solid var(--line);
    padding: 12px 20px;
    gap: 12px;
  }

  .navbar__nav--mobile a {
    color: var(--ink);
    text-decoration: none;
    font-size: 15px;
    font-weight: 500;
  }
}
</style>
