<script setup lang="ts">
import { contactLinks } from '~/config/contactLinks'

const isOpen = ref(false)

const chatOptions = [
  { label: 'WhatsApp', href: contactLinks.whatsappHref, icon: '💬', newTab: true },
  { label: 'Viber', href: contactLinks.viberHref, icon: '☎️', newTab: true },
  { label: 'Call Us', href: contactLinks.phoneHref, icon: '📞', newTab: false },
  { label: 'Email', href: contactLinks.emailHref, icon: '✉️', newTab: false }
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
  <div class="fixed right-7 bottom-7 z-40 flex flex-col items-end gap-3.5">
    <div v-if="isOpen" class="bg-surface flex w-[220px] flex-col gap-2.5 rounded p-[18px] shadow-[0_8px_32px_rgba(0,0,0,0.18)]">
      <div class="font-heading text-charcoal mb-1 text-[15px] font-semibold">Chat With Us</div>
      <a
        v-for="option in chatOptions"
        :key="option.label"
        :href="option.href"
        :target="option.newTab ? '_blank' : undefined"
        :rel="option.newTab ? 'noopener noreferrer' : undefined"
        class="border-line bg-bg text-ink flex items-center gap-2 border px-3 py-2.5 text-sm no-underline"
      >
        {{ option.icon }} {{ option.label }}
      </a>
    </div>

    <button
      type="button"
      class="animate-pulse-brass bg-brass h-[58px] w-[58px] cursor-pointer rounded-full border-none text-2xl shadow-[0_6px_20px_rgba(0,0,0,0.25)]"
      :aria-expanded="isOpen"
      aria-controls="floating-chat-panel"
      aria-label="Toggle contact options"
      @click="isOpen = !isOpen"
    >
      💬
    </button>
  </div>
</template>
