<template>
  <div class="app-container">
    <!-- Background Effects -->
    <div class="bg-gradient"></div>
    <div class="bg-grid"></div>

    <!-- Navigation -->
    <Navbar />

    <!-- Main Content -->
    <main>
      <section id="home">
        <Hero />
      </section>

      <section id="about">
        <About />
      </section>

      <section id="experience">
        <Experience />
      </section>

      <section id="journey">
        <Journey />
      </section>

      <section id="projects">
        <Projects />
      </section>

      <section id="why-me">
        <WhyProfession />
      </section>

      <section id="services">
        <Services />
      </section>

      <section id="contact">
        <Contact />
      </section>
    </main>

    <!-- Footer -->
    <Footer />

    <!-- Floating Buttons -->
    <ScrollTop />
    <ScrollBottom />
  </div>
</template>

<script setup>
import Navbar from './components/Navbar.vue'
import Hero from './components/Hero.vue'
import About from './components/About.vue'
import Experience from './components/Experience.vue'
import Journey from './components/Journey.vue'
import Projects from './components/Projects.vue'
import WhyProfession from './components/WhyProfession.vue'
import Services from './components/Services.vue'
import Contact from './components/Contact.vue'
import Footer from './components/Footer.vue'
import ScrollTop from './components/ScrollTop.vue'
import ScrollBottom from './components/ScrollBottom.vue'
</script>

<style scoped>
.app-container {
  position: relative;
  min-height: 100vh;
  overflow-x: hidden;
  background: #09090b;
  color: #fafafa;
}

main {
  position: relative;
  z-index: 2;
}

section {
  position: relative;
}

.bg-gradient {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;

  background:
    radial-gradient(
      circle at 20% 20%,
      rgba(99, 102, 241, 0.15),
      transparent 35%
    ),
    radial-gradient(
      circle at 80% 30%,
      rgba(139, 92, 246, 0.12),
      transparent 35%
    ),
    radial-gradient(
      circle at 50% 80%,
      rgba(6, 182, 212, 0.1),
      transparent 35%
    );
}

.bg-grid {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;

  background-image:
    linear-gradient(
      rgba(255,255,255,0.02) 1px,
      transparent 1px
    ),
    linear-gradient(
      90deg,
      rgba(255,255,255,0.02) 1px,
      transparent 1px
    );

  background-size: 40px 40px;
  mask-image: radial-gradient(
    ellipse at center,
    black 50%,
    transparent 100%
  );
}

html {
  scroll-behavior: smooth;
}

::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: #09090b;
}

::-webkit-scrollbar-thumb {
  background: #6366f1;
  border-radius: 999px;
}

::-webkit-scrollbar-thumb:hover {
  background: #8b5cf6;
}
</style>