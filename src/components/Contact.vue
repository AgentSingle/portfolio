<template>
  <section class="contact-section">
    <div class="container">
      <!-- Header -->
      <div
        class="section-header"
        data-aos="fade-up"
      >
        <span class="section-tag">
          Contact Me
        </span>

        <h2 class="section-title">
          Let's Build Something
          <span class="gradient-text">
            Amazing Together
          </span>
        </h2>

        <p class="section-description">
          Have a project, business idea, or collaboration opportunity?
          I'd love to hear about it. Send me a message and let's talk.
        </p>
      </div>

      <div class="contact-grid">
        <!-- Left -->
        <div
          class="contact-info"
          data-aos="fade-right"
        >
          <div class="info-card">
            <div class="icon-box">
              <Mail :size="24" />
            </div>

            <div>
              <h3>Email</h3>
              <a href="mailto:sudipta@example.com">
                sudipta@example.com
              </a>
            </div>
          </div>

          <div class="info-card">
            <div class="icon-box">
              <Phone :size="24" />
            </div>

            <div>
              <h3>Phone</h3>
              <a href="tel:+910000000000">
                +91 00000 00000
              </a>
            </div>
          </div>

          <div class="info-card">
            <div class="icon-box">
              <MapPin :size="24" />
            </div>

            <div>
              <h3>Location</h3>
              <span>
                Kolkata, West Bengal, India
              </span>
            </div>
          </div>

          <div class="social-card">
            <h3>Connect With Me</h3>

            <div class="social-links">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github :size="20" />
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin :size="20" />
              </a>

              <a
                href="mailto:sudipta@example.com"
              >
                <Mail :size="20" />
              </a>
            </div>
          </div>
        </div>

        <!-- Right -->
        <div
          class="contact-form-wrapper"
          data-aos="fade-left"
        >
          <form
            class="contact-form"
            @submit.prevent="submitForm"
          >
            <div class="form-group">
              <label>Name</label>

              <input
                v-model="form.name"
                type="text"
                placeholder="Enter your name"
                required
              />
            </div>

            <div class="form-group">
              <label>Email</label>

              <input
                v-model="form.email"
                type="email"
                placeholder="Enter your email"
                required
              />
            </div>

            <div class="form-group">
              <label>Subject</label>

              <input
                v-model="form.subject"
                type="text"
                placeholder="Project discussion"
                required
              />
            </div>

            <div class="form-group">
              <label>Message</label>

              <textarea
                v-model="form.message"
                rows="6"
                placeholder="Tell me about your project..."
                required
              />
            </div>

            <button
              type="submit"
              class="submit-btn"
              :disabled="loading"
            >
              <Loader2
                v-if="loading"
                class="spin"
                :size="18"
              />

              <Send
                v-else
                :size="18"
              />

              {{ loading ? 'Sending...' : 'Send Message' }}
            </button>

            <div
              v-if="successMessage"
              class="success-message"
            >
              {{ successMessage }}
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { reactive, ref } from 'vue'

import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Send,
  Loader2
} from 'lucide-vue-next'

const loading = ref(false)
const successMessage = ref('')

const form = reactive({
  name: '',
  email: '',
  subject: '',
  message: '',
})

const submitForm = async () => {
  loading.value = true
  successMessage.value = ''

  try {
    // Replace with EmailJS / API integration
    await new Promise((resolve) =>
      setTimeout(resolve, 1500)
    )

    successMessage.value =
      'Thank you! Your message has been sent successfully.'

    form.name = ''
    form.email = ''
    form.subject = ''
    form.message = ''
  } catch (error) {
    console.error(error)
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.contact-section {
  position: relative;
  padding: 120px 8%;
}

.container {
  max-width: 1400px;
  margin: auto;
}

/* Header */

.section-header {
  text-align: center;
  margin-bottom: 80px;
}

.section-tag {
  display: inline-block;

  padding: 10px 18px;

  border-radius: 999px;

  color: #06b6d4;

  background: rgba(255,255,255,.04);

  border: 1px solid rgba(255,255,255,.08);

  font-size: .9rem;
  font-weight: 600;
}

.section-title {
  margin-top: 24px;

  font-size: clamp(2.5rem, 5vw, 4rem);

  line-height: 1.2;
}

.gradient-text {
  background: linear-gradient(
    90deg,
    #6366f1,
    #8b5cf6,
    #06b6d4
  );

  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.section-description {
  max-width: 760px;

  margin: 20px auto 0;

  color: #a1a1aa;

  line-height: 1.9;
}

/* Layout */

.contact-grid {
  display: grid;
  grid-template-columns: 420px 1fr;
  gap: 40px;
}

/* Left */

.contact-info {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.info-card,
.social-card {
  padding: 24px;

  border-radius: 24px;

  background: rgba(255,255,255,.03);

  border: 1px solid rgba(255,255,255,.08);

  backdrop-filter: blur(20px);
}

.info-card {
  display: flex;
  align-items: center;
  gap: 16px;
}

.icon-box {
  width: 60px;
  height: 60px;

  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 16px;

  color: white;

  background: linear-gradient(
    135deg,
    #6366f1,
    #8b5cf6
  );
}

.info-card h3,
.social-card h3 {
  margin-bottom: 6px;
}

.info-card a,
.info-card span {
  color: #a1a1aa;
  text-decoration: none;
}

.social-links {
  display: flex;
  gap: 12px;
  margin-top: 20px;
}

.social-links a {
  width: 50px;
  height: 50px;

  display: flex;
  align-items: center;
  justify-content: center;

  color: white;

  border-radius: 14px;

  background: rgba(255,255,255,.05);

  transition: all .3s ease;
}

.social-links a:hover {
  transform: translateY(-4px);

  background: rgba(
    99,
    102,
    241,
    .25
  );
}

/* Form */

.contact-form-wrapper {
  padding: 35px;

  border-radius: 28px;

  background: rgba(255,255,255,.03);

  border: 1px solid rgba(255,255,255,.08);

  backdrop-filter: blur(20px);
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-group label {
  margin-bottom: 10px;

  font-size: .95rem;
  font-weight: 600;
}

.form-group input,
.form-group textarea {
  width: 100%;

  padding: 14px 16px;

  border-radius: 14px;

  outline: none;

  color: white;

  background: rgba(255,255,255,.04);

  border: 1px solid rgba(255,255,255,.08);

  transition: all .3s ease;
}

.form-group input:focus,
.form-group textarea:focus {
  border-color: #6366f1;

  box-shadow:
    0 0 0 4px rgba(
      99,
      102,
      241,
      .15
    );
}

.form-group textarea {
  resize: vertical;
}

.submit-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  padding: 16px;

  border: none;

  cursor: pointer;

  border-radius: 14px;

  font-weight: 600;

  color: white;

  background: linear-gradient(
    135deg,
    #6366f1,
    #8b5cf6
  );

  transition: all .3s ease;
}

.submit-btn:hover:not(:disabled) {
  transform: translateY(-3px);
}

.submit-btn:disabled {
  opacity: .7;
  cursor: wait;
}

.success-message {
  padding: 14px 16px;

  border-radius: 14px;

  color: #4ade80;

  background: rgba(
    74,
    222,
    128,
    .08
  );

  border: 1px solid rgba(
    74,
    222,
    128,
    .25
  );
}

.spin {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0);
  }

  to {
    transform: rotate(360deg);
  }
}

/* Responsive */

@media (max-width: 992px) {
  .contact-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .contact-section {
    padding: 100px 6%;
  }

  .section-title {
    font-size: 2.2rem;
  }

  .contact-form-wrapper {
    padding: 24px;
  }
}

@media (max-width: 500px) {
  .section-title {
    font-size: 2rem;
  }

  .icon-box {
    width: 50px;
    height: 50px;
  }

  .info-card {
    align-items: flex-start;
  }
}
</style>