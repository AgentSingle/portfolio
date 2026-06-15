<template>
  <section class="hero">
    <!-- Floating Background Blobs -->
    <div class="blob blob-1"></div>
    <div class="blob blob-2"></div>
    <div class="blob blob-3"></div>

    <div class="hero-container">
      <!-- Left Content -->
      <div class="hero-content">
        <p class="hero-tag">
          👋 Welcome To My Portfolio
        </p>

        <h1 class="hero-title">
          Hi, I'm
          <span class="gradient-text">
            Sudipta Mandal
          </span>
        </h1>

        <h2 class="hero-role">
          <span ref="typedElement"></span>
        </h2>

        <p class="hero-description">
          I build scalable desktop, mobile and web applications,
          automate business workflows, and transform ideas
          into high-performance digital products.
        </p>

        <div class="hero-actions">
          <a
            href="#projects"
            class="btn btn-primary"
            @click.prevent="scrollTo('projects')"
          >
            View Projects
          </a>

          <a
            href="#contact"
            class="btn btn-secondary"
            @click.prevent="scrollTo('contact')"
          >
            Contact Me
          </a>
        </div>

        <div class="hero-socials">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github />
          </a>

          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Linkedin />
          </a>

          <a
            href="mailto:example@gmail.com"
          >
            <Mail />
          </a>
        </div>
      </div>

      <!-- Right Content -->
      <div class="hero-image-wrapper">
        <div class="hero-image-card">
          <div class="profile-ring"></div>

          <img
            src="https://avatars.githubusercontent.com/u/9919?v=4"
            alt="Profile"
            class="profile-image"
          />

          <div class="floating-card card-1">
            Flutter
          </div>

          <div class="floating-card card-2">
            Django
          </div>

          <div class="floating-card card-3">
            Vue 3
          </div>
        </div>
      </div>
    </div>

    <div
      class="scroll-indicator"
      @click="scrollTo('about')"
    >
      <ChevronDown />
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import Typed from 'typed.js'
import gsap from 'gsap'

import {
  Github,
  Linkedin,
  Mail,
  ChevronDown,
} from 'lucide-vue-next'

const typedElement = ref(null)

let typedInstance = null

const scrollTo = (id) => {
  const section = document.getElementById(id)

  if (!section) return

  section.scrollIntoView({
    behavior: 'smooth',
  })
}

onMounted(() => {
  typedInstance = new Typed(
    typedElement.value,
    {
      strings: [
        'Freelance Software Developer',
        'Flutter Developer',
        'Python Developer',
        'Django Developer',
        'Vue Developer',
        'STRAPI Developer',
        'Grafana Developer',
        'Full Stack Developer',
      ],
      typeSpeed: 60,
      backSpeed: 30,
      backDelay: 1500,
      loop: true,
      showCursor: true,
    }
  )

  gsap.from('.hero-tag', {
    y: 30,
    opacity: 0,
    duration: 1,
  })

  gsap.from('.hero-title', {
    y: 40,
    opacity: 0,
    duration: 1,
    delay: 0.2,
  })

  gsap.from('.hero-role', {
    y: 40,
    opacity: 0,
    duration: 1,
    delay: 0.4,
  })

  gsap.from('.hero-description', {
    y: 40,
    opacity: 0,
    duration: 1,
    delay: 0.6,
  })

  gsap.from('.hero-actions', {
    y: 40,
    opacity: 0,
    duration: 1,
    delay: 0.8,
  })

  gsap.from('.hero-socials', {
    y: 40,
    opacity: 0,
    duration: 1,
    delay: 1,
  })

  gsap.from('.hero-image-card', {
    x: 80,
    opacity: 0,
    duration: 1.2,
    delay: 0.4,
  })

  gsap.to('.blob-1', {
    x: 50,
    y: 20,
    repeat: -1,
    yoyo: true,
    duration: 8,
  })

  gsap.to('.blob-2', {
    x: -50,
    y: 40,
    repeat: -1,
    yoyo: true,
    duration: 10,
  })

  gsap.to('.blob-3', {
    x: 30,
    y: -40,
    repeat: -1,
    yoyo: true,
    duration: 12,
  })
})

onBeforeUnmount(() => {
  if (typedInstance) {
    typedInstance.destroy()
  }
})
</script>

<style scoped>
.hero {
  position: relative;
  min-height: 100vh;

  display: flex;
  align-items: center;

  padding: 120px 8%;
  overflow: hidden;
}

.hero-container {
  width: 100%;
  max-width: 1400px;

  margin: auto;

  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 60px;
  align-items: center;
}

.hero-tag {
  display: inline-flex;
  align-items: center;

  padding: 10px 18px;

  border-radius: 999px;

  background: rgba(255,255,255,0.05);

  border: 1px solid rgba(255,255,255,0.08);

  margin-bottom: 24px;
}

.hero-title {
  font-size: clamp(3rem, 7vw, 6rem);
  line-height: 1.05;
  margin-bottom: 16px;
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

.hero-role {
  font-size: 2rem;
  min-height: 60px;
  color: #06b6d4;
  margin-bottom: 24px;
}

.hero-description {
  max-width: 700px;
  color: #a1a1aa;
  line-height: 1.8;
  font-size: 1.05rem;
  margin-bottom: 36px;
}

.hero-actions {
  display: flex;
  gap: 16px;
  margin-bottom: 32px;
}

.btn {
  padding: 14px 28px;
  border-radius: 14px;
  text-decoration: none;
  font-weight: 600;

  transition: all 0.3s ease;
}

.btn-primary {
  background: linear-gradient(
    135deg,
    #6366f1,
    #8b5cf6
  );

  color: white;
}

.btn-primary:hover {
  transform: translateY(-4px);
}

.btn-secondary {
  border: 1px solid rgba(255,255,255,0.1);
  color: white;
  background: rgba(255,255,255,0.04);
}

.btn-secondary:hover {
  transform: translateY(-4px);
}

.hero-socials {
  display: flex;
  gap: 16px;
}

.hero-socials a {
  width: 48px;
  height: 48px;

  display: flex;
  align-items: center;
  justify-content: center;

  color: white;

  border-radius: 14px;

  background: rgba(255,255,255,0.04);

  transition: all 0.3s ease;
}

.hero-socials a:hover {
  transform: translateY(-4px);
  color: #6366f1;
}

.hero-image-wrapper {
  display: flex;
  justify-content: center;
}

.hero-image-card {
  position: relative;

  width: 420px;
  height: 420px;

  border-radius: 32px;

  backdrop-filter: blur(20px);

  background: rgba(255,255,255,0.03);

  border: 1px solid rgba(255,255,255,0.08);

  display: flex;
  justify-content: center;
  align-items: center;
}

.profile-ring {
  position: absolute;

  width: 300px;
  height: 300px;

  border-radius: 50%;

  background: linear-gradient(
    135deg,
    #6366f1,
    #06b6d4
  );

  filter: blur(30px);
  opacity: 0.5;
}

.profile-image {
  width: 260px;
  height: 260px;

  border-radius: 50%;
  object-fit: cover;

  position: relative;
  z-index: 2;
}

.floating-card {
  position: absolute;

  padding: 10px 16px;

  border-radius: 12px;

  background: rgba(255,255,255,0.08);

  backdrop-filter: blur(20px);

  border: 1px solid rgba(255,255,255,0.08);

  font-weight: 600;
}

.card-1 {
  top: 40px;
  left: -20px;
}

.card-2 {
  right: -20px;
  top: 120px;
}

.card-3 {
  bottom: 40px;
  left: 40px;
}

.scroll-indicator {
  position: absolute;

  bottom: 30px;
  left: 50%;

  transform: translateX(-50%);

  cursor: pointer;

  animation: bounce 2s infinite;
}

.blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(100px);
}

.blob-1 {
  width: 350px;
  height: 350px;

  background: rgba(99,102,241,0.2);

  top: 0;
  left: 0;
}

.blob-2 {
  width: 300px;
  height: 300px;

  background: rgba(139,92,246,0.15);

  right: 0;
  top: 20%;
}

.blob-3 {
  width: 300px;
  height: 300px;

  background: rgba(6,182,212,0.15);

  bottom: 0;
  left: 40%;
}

@keyframes bounce {
  0%,100% {
    transform: translateX(-50%) translateY(0);
  }

  50% {
    transform: translateX(-50%) translateY(10px);
  }
}

@media (max-width: 992px) {
  .hero-container {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .hero-actions {
    justify-content: center;
  }

  .hero-socials {
    justify-content: center;
  }

  .hero-image-card {
    width: 320px;
    height: 320px;
  }

  .profile-image {
    width: 200px;
    height: 200px;
  }
}

@media (max-width: 600px) {
  .hero {
    padding-top: 140px;
  }

  .hero-role {
    font-size: 1.3rem;
  }

  .hero-image-card {
    width: 280px;
    height: 280px;
  }
}
</style>