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
</script>

<template>
  <form class="consultation-form" novalidate @submit.prevent="handleSubmit">
    <div class="consultation-form__row">
      <div class="consultation-form__field">
        <label for="consultation-name">Full Name</label>
        <input
          id="consultation-name"
          v-model="form.name"
          type="text"
          placeholder="Your name"
          :aria-invalid="!!errors.name"
          aria-describedby="consultation-name-error"
        />
        <p v-if="errors.name" id="consultation-name-error" class="consultation-form__error">{{ errors.name }}</p>
      </div>

      <div class="consultation-form__field">
        <label for="consultation-phone">Phone Number</label>
        <input
          id="consultation-phone"
          v-model="form.phone"
          type="tel"
          placeholder="+977-"
          :aria-invalid="!!errors.phone"
          aria-describedby="consultation-phone-error"
        />
        <p v-if="errors.phone" id="consultation-phone-error" class="consultation-form__error">{{ errors.phone }}</p>
      </div>
    </div>

    <div class="consultation-form__field consultation-form__field--full">
      <label for="consultation-email">Email Address</label>
      <input
        id="consultation-email"
        v-model="form.email"
        type="email"
        placeholder="you@email.com"
        :aria-invalid="!!errors.email"
        aria-describedby="consultation-email-error"
      />
      <p v-if="errors.email" id="consultation-email-error" class="consultation-form__error">{{ errors.email }}</p>
    </div>

    <fieldset class="consultation-form__field consultation-form__field--full">
      <legend>Preferred Contact Method</legend>
      <div class="consultation-form__radios">
        <label><input v-model="form.contactMethod" type="radio" name="contactMethod" value="call" /> Call</label>
        <label><input v-model="form.contactMethod" type="radio" name="contactMethod" value="email" /> Email</label>
        <label
          ><input v-model="form.contactMethod" type="radio" name="contactMethod" value="whatsapp" /> WhatsApp</label
        >
      </div>
      <p v-if="errors.contactMethod" class="consultation-form__error">{{ errors.contactMethod }}</p>
    </fieldset>

    <div class="consultation-form__field consultation-form__field--full">
      <label for="consultation-datetime">Preferred Date/Time (optional)</label>
      <input id="consultation-datetime" v-model="form.preferredDateTime" type="datetime-local" />
    </div>

    <div class="consultation-form__field consultation-form__field--full">
      <label for="consultation-description">Brief Case Description</label>
      <textarea
        id="consultation-description"
        v-model="form.caseDescription"
        rows="4"
        placeholder="What can we help with?"
        :aria-invalid="!!errors.caseDescription"
        aria-describedby="consultation-description-error"
      />
      <p v-if="errors.caseDescription" id="consultation-description-error" class="consultation-form__error">
        {{ errors.caseDescription }}
      </p>
    </div>

    <div class="consultation-form__field consultation-form__field--full">
      <button type="submit" class="consultation-form__submit pulse-cta">Request Consultation</button>
    </div>
  </form>
</template>

<style scoped>
.consultation-form {
  background: var(--surface);
  padding: 40px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.consultation-form__row {
  display: contents;
}

.consultation-form__field {
  grid-column: span 1;
  border: none;
  margin: 0;
  padding: 0;
}

.consultation-form__field--full {
  grid-column: span 2;
}

label,
legend {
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

.consultation-form__radios {
  display: flex;
  gap: 20px;
  font-size: 14px;
  color: var(--ink-muted);
}

.consultation-form__radios label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 400;
  color: var(--ink-muted);
  margin-bottom: 0;
}

.consultation-form__error {
  color: #b3261e;
  font-size: 13px;
  margin: 6px 0 0;
}

.consultation-form__submit {
  width: 100%;
  background: var(--brass);
  color: #fff;
  border: none;
  padding: 15px;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
}

@media (max-width: 640px) {
  .consultation-form {
    grid-template-columns: 1fr;
    padding: 24px;
  }

  .consultation-form__field {
    grid-column: span 1 !important;
  }
}
</style>
