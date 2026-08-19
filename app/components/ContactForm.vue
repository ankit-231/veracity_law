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
</script>

<template>
  <form class="contact-form" novalidate @submit.prevent="handleSubmit">
    <div class="contact-form__field">
      <label for="contact-name">Full Name</label>
      <input
        id="contact-name"
        v-model="form.name"
        type="text"
        placeholder="Your name"
        :aria-invalid="!!errors.name"
        aria-describedby="contact-name-error"
      />
      <p v-if="errors.name" id="contact-name-error" class="contact-form__error">{{ errors.name }}</p>
    </div>

    <div class="contact-form__field">
      <label for="contact-email">Email Address</label>
      <input
        id="contact-email"
        v-model="form.email"
        type="email"
        placeholder="you@email.com"
        :aria-invalid="!!errors.email"
        aria-describedby="contact-email-error"
      />
      <p v-if="errors.email" id="contact-email-error" class="contact-form__error">{{ errors.email }}</p>
    </div>

    <div class="contact-form__field">
      <label for="contact-phone">Phone Number</label>
      <input
        id="contact-phone"
        v-model="form.phone"
        type="tel"
        placeholder="+977-"
        :aria-invalid="!!errors.phone"
        aria-describedby="contact-phone-error"
      />
      <p v-if="errors.phone" id="contact-phone-error" class="contact-form__error">{{ errors.phone }}</p>
    </div>

    <div class="contact-form__field">
      <label for="contact-subject">Subject</label>
      <input
        id="contact-subject"
        v-model="form.subject"
        type="text"
        placeholder="How can we help?"
        :aria-invalid="!!errors.subject"
        aria-describedby="contact-subject-error"
      />
      <p v-if="errors.subject" id="contact-subject-error" class="contact-form__error">{{ errors.subject }}</p>
    </div>

    <div class="contact-form__field">
      <label for="contact-message">Message</label>
      <textarea
        id="contact-message"
        v-model="form.message"
        rows="4"
        placeholder="Tell us more"
        :aria-invalid="!!errors.message"
        aria-describedby="contact-message-error"
      />
      <p v-if="errors.message" id="contact-message-error" class="contact-form__error">{{ errors.message }}</p>
    </div>

    <button type="submit" class="contact-form__submit">Send Message</button>
  </form>
</template>

<style scoped>
.contact-form {
  background: var(--surface);
  padding: 40px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

label {
  display: block;
  font-size: 13px;
  color: var(--charcoal);
  font-weight: 600;
  margin-bottom: 6px;
}

input,
textarea {
  width: 100%;
  box-sizing: border-box;
  padding: 12px;
  border: 1px solid var(--line);
  font-size: 14px;
  font-family: inherit;
}

input[aria-invalid='true'],
textarea[aria-invalid='true'] {
  border-color: #b3261e;
}

.contact-form__error {
  color: #b3261e;
  font-size: 13px;
  margin: 6px 0 0;
}

.contact-form__submit {
  background: var(--brass);
  color: #fff;
  border: none;
  padding: 15px;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
}

@media (max-width: 640px) {
  .contact-form {
    padding: 24px;
  }
}
</style>
