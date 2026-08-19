<script setup lang="ts">
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const form = reactive({
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: ''
})

const errors = reactive({
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: ''
})

function validate() {
  errors.name = form.name.trim() ? '' : 'Please enter your full name.'
  errors.email = EMAIL_PATTERN.test(form.email.trim()) ? '' : 'Please enter a valid email address.'
  errors.phone = form.phone.trim() ? '' : 'Please enter a phone number.'
  errors.subject = form.subject.trim() ? '' : 'Please enter a subject.'
  errors.message = form.message.trim() ? '' : 'Please enter a message.'

  return !Object.values(errors).some(Boolean)
}

function handleSubmit() {
  if (!validate()) return

  // TODO: wire to contact API / CRM once backend is available.
  console.log('Contact form submitted', { ...form })
}

const inputClasses =
  'border-line font-body box-border w-full border px-3 py-3 text-sm aria-[invalid=true]:border-[#b3261e]'
const labelClasses = 'text-charcoal mb-1.5 block text-[13px] font-semibold'
const errorClasses = 'mt-1.5 text-[13px] text-[#b3261e]'
</script>

<template>
  <form class="bg-surface flex flex-col gap-5 p-6 sm:p-10" novalidate @submit.prevent="handleSubmit">
    <div>
      <label :class="labelClasses" for="contact-name">Full Name</label>
      <input
        id="contact-name"
        v-model="form.name"
        type="text"
        placeholder="Your name"
        :class="inputClasses"
        :aria-invalid="!!errors.name"
        aria-describedby="contact-name-error"
      />
      <p v-if="errors.name" id="contact-name-error" :class="errorClasses">{{ errors.name }}</p>
    </div>

    <div>
      <label :class="labelClasses" for="contact-email">Email Address</label>
      <input
        id="contact-email"
        v-model="form.email"
        type="email"
        placeholder="you@email.com"
        :class="inputClasses"
        :aria-invalid="!!errors.email"
        aria-describedby="contact-email-error"
      />
      <p v-if="errors.email" id="contact-email-error" :class="errorClasses">{{ errors.email }}</p>
    </div>

    <div>
      <label :class="labelClasses" for="contact-phone">Phone Number</label>
      <input
        id="contact-phone"
        v-model="form.phone"
        type="tel"
        placeholder="+977-"
        :class="inputClasses"
        :aria-invalid="!!errors.phone"
        aria-describedby="contact-phone-error"
      />
      <p v-if="errors.phone" id="contact-phone-error" :class="errorClasses">{{ errors.phone }}</p>
    </div>

    <div>
      <label :class="labelClasses" for="contact-subject">Subject</label>
      <input
        id="contact-subject"
        v-model="form.subject"
        type="text"
        placeholder="How can we help?"
        :class="inputClasses"
        :aria-invalid="!!errors.subject"
        aria-describedby="contact-subject-error"
      />
      <p v-if="errors.subject" id="contact-subject-error" :class="errorClasses">{{ errors.subject }}</p>
    </div>

    <div>
      <label :class="labelClasses" for="contact-message">Message</label>
      <textarea
        id="contact-message"
        v-model="form.message"
        rows="4"
        placeholder="Tell us more"
        :class="inputClasses"
        :aria-invalid="!!errors.message"
        aria-describedby="contact-message-error"
      />
      <p v-if="errors.message" id="contact-message-error" :class="errorClasses">{{ errors.message }}</p>
    </div>

    <button type="submit" class="bg-brass cursor-pointer border-none py-[15px] text-[15px] font-bold text-white">
      Send Message
    </button>
  </form>
</template>
