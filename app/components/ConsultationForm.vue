<script setup lang="ts">
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const form = reactive({
  name: '',
  phone: '',
  email: '',
  contactMethod: '',
  caseDescription: '',
  preferredDateTime: ''
})

const errors = reactive({
  name: '',
  phone: '',
  email: '',
  contactMethod: '',
  caseDescription: ''
})

function validate() {
  errors.name = form.name.trim() ? '' : 'Please enter your full name.'
  errors.phone = form.phone.trim() ? '' : 'Please enter a phone number.'
  errors.email = EMAIL_PATTERN.test(form.email.trim()) ? '' : 'Please enter a valid email address.'
  errors.contactMethod = form.contactMethod ? '' : 'Please select a preferred contact method.'
  errors.caseDescription = form.caseDescription.trim() ? '' : 'Please briefly describe your case.'

  return !Object.values(errors).some(Boolean)
}

function handleSubmit() {
  if (!validate()) return

  // TODO: wire to booking API / CRM once backend is available.
  console.log('Consultation request submitted', { ...form })
}

const inputClasses =
  'border-line font-body box-border w-full border px-3 py-3 text-sm aria-[invalid=true]:border-[#b3261e]'
const labelClasses = 'text-charcoal mb-1.5 block text-[13px] font-semibold'
const errorClasses = 'mt-1.5 text-[13px] text-[#b3261e]'
</script>

<template>
  <form class="bg-surface grid grid-cols-1 gap-5 p-6 sm:grid-cols-2 sm:p-10" novalidate @submit.prevent="handleSubmit">
    <div>
      <label :class="labelClasses" for="consultation-name">Full Name</label>
      <input
        id="consultation-name"
        v-model="form.name"
        type="text"
        placeholder="Your name"
        :class="inputClasses"
        :aria-invalid="!!errors.name"
        aria-describedby="consultation-name-error"
      />
      <p v-if="errors.name" id="consultation-name-error" :class="errorClasses">{{ errors.name }}</p>
    </div>

    <div>
      <label :class="labelClasses" for="consultation-phone">Phone Number</label>
      <input
        id="consultation-phone"
        v-model="form.phone"
        type="tel"
        placeholder="+977-"
        :class="inputClasses"
        :aria-invalid="!!errors.phone"
        aria-describedby="consultation-phone-error"
      />
      <p v-if="errors.phone" id="consultation-phone-error" :class="errorClasses">{{ errors.phone }}</p>
    </div>

    <div class="sm:col-span-2">
      <label :class="labelClasses" for="consultation-email">Email Address</label>
      <input
        id="consultation-email"
        v-model="form.email"
        type="email"
        placeholder="you@email.com"
        :class="inputClasses"
        :aria-invalid="!!errors.email"
        aria-describedby="consultation-email-error"
      />
      <p v-if="errors.email" id="consultation-email-error" :class="errorClasses">{{ errors.email }}</p>
    </div>

    <fieldset class="m-0 border-none p-0 sm:col-span-2">
      <legend :class="labelClasses">Preferred Contact Method</legend>
      <div class="text-ink-muted flex gap-5 text-sm">
        <label class="flex items-center gap-1.5 font-normal"
          ><input v-model="form.contactMethod" type="radio" name="contactMethod" value="call" /> Call</label
        >
        <label class="flex items-center gap-1.5 font-normal"
          ><input v-model="form.contactMethod" type="radio" name="contactMethod" value="email" /> Email</label
        >
        <label class="flex items-center gap-1.5 font-normal"
          ><input v-model="form.contactMethod" type="radio" name="contactMethod" value="whatsapp" /> WhatsApp</label
        >
      </div>
      <p v-if="errors.contactMethod" :class="errorClasses">{{ errors.contactMethod }}</p>
    </fieldset>

    <div class="sm:col-span-2">
      <label :class="labelClasses" for="consultation-datetime">Preferred Date/Time (optional)</label>
      <input id="consultation-datetime" v-model="form.preferredDateTime" type="datetime-local" :class="inputClasses" />
    </div>

    <div class="sm:col-span-2">
      <label :class="labelClasses" for="consultation-description">Brief Case Description</label>
      <textarea
        id="consultation-description"
        v-model="form.caseDescription"
        rows="4"
        placeholder="What can we help with?"
        :class="inputClasses"
        :aria-invalid="!!errors.caseDescription"
        aria-describedby="consultation-description-error"
      />
      <p v-if="errors.caseDescription" id="consultation-description-error" :class="errorClasses">
        {{ errors.caseDescription }}
      </p>
    </div>

    <div class="sm:col-span-2">
      <button
        type="submit"
        class="animate-pulse-brass bg-brass w-full cursor-pointer border-none py-[15px] text-[15px] font-bold text-white"
      >
        Request Consultation
      </button>
    </div>
  </form>
</template>
