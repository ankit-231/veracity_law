<script setup lang="ts">
import { contactLinks } from '~/config/contactLinks'

const isOpen = ref(false)

const chatOptions = [
  { label: 'WhatsApp', href: contactLinks.whatsappHref, icon: '💬' },
  { label: 'Viber', href: contactLinks.viberHref, icon: '☎️' },
  { label: 'Call Us', href: contactLinks.phoneHref, icon: '📞' },
  { label: 'Email', href: contactLinks.emailHref, icon: '✉️' }
]

function close() {
  isOpen.value = false
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') close()
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', handleKeydown))
</script>

<template>
  <div class="floating-chat">
    <div v-if="isOpen" class="floating-chat__panel">
      <div class="floating-chat__title">Chat With Us</div>
      <a v-for="option in chatOptions" :key="option.label" :href="option.href" class="floating-chat__option">
        {{ option.icon }} {{ option.label }}
      </a>
    </div>

    <button
      type="button"
      class="floating-chat__toggle pulse-cta"
      :aria-expanded="isOpen"
      aria-controls="floating-chat-panel"
      aria-label="Toggle contact options"
      @click="isOpen = !isOpen"
    >
      💬
    </button>
  </div>
</template>

<style scoped>
.floating-chat {
  position: fixed;
  bottom: 28px;
  right: 28px;
  z-index: 40;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 14px;
}

.floating-chat__panel {
  display: flex;
  flex-direction: column;
  background: #fff;
  border-radius: 4px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.18);
  padding: 18px;
  width: 220px;
  gap: 10px;
}

.floating-chat__title {
  font-family: 'Zilla Slab', serif;
  color: var(--charcoal);
  font-weight: 600;
  font-size: 15px;
  margin-bottom: 4px;
}

.floating-chat__option {
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--bg);
  border: 1px solid var(--line);
  padding: 10px 12px;
  font-size: 14px;
  color: var(--ink);
  text-decoration: none;
}

.floating-chat__toggle {
  width: 58px;
  height: 58px;
  border-radius: 50%;
  background: var(--brass);
  border: none;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.25);
  font-size: 24px;
  cursor: pointer;
}
</style>
