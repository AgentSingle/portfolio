<template>
  <header
    class="navbar"
    :class="{
      scrolled: isScrolled,
    }"
  >
    <div class="container">
      <!-- Logo -->
      <a
        href="#home"
        class="logo"
        @click.prevent="scrollToSection('home')"
      >
        <span class="gradient-text">Sudipta</span>
        <span class="dot">.</span>
      </a>

      <!-- Desktop Navigation -->
      <nav class="desktop-nav">
        <a
          v-for="item in menuItems"
          :key="item.id"
          :href="`#${item.id}`"
          class="nav-link"
          :class="{ active: activeSection === item.id }"
          @click.prevent="scrollToSection(item.id)"
        >
          {{ item.label }}
        </a>
      </nav>

      <!-- Right Actions -->
      <div class="actions">
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          class="icon-btn"
        >
          <Github :size="18" />
        </a>

        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          class="icon-btn"
        >
          <Linkedin :size="18" />
        </a>

        <button
          class="mobile-menu-btn"
          @click="toggleMenu"
        >
          <Menu
            v-if="!isMenuOpen"
            :size="24"
          />
          <X
            v-else
            :size="24"
          />
        </button>
      </div>
    </div>

    <!-- Mobile Menu -->
    <Transition name="menu">
      <div
        v-if="isMenuOpen"
        class="mobile-menu"
      >
        <a
          v-for="item in menuItems"
          :key="item.id"
          :href="`#${item.id}`"
          class="mobile-link"
          @click.prevent="handleMobileNavigation(item.id)"
        >
          {{ item.label }}
        </a>

        <div class="mobile-socials">
          <a
            href="https://github.com/AgentSingle"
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
        </div>
      </div>
    </Transition>
  </header>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { Menu, X, Github, Linkedin } from 'lucide-vue-next'
import gsap from 'gsap'

const isScrolled = ref(false)
const isMenuOpen = ref(false)
const activeSection = ref('home')

const menuItems = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'journey', label: 'Journey' },
  { id: 'projects', label: 'Projects' },
  { id: 'why-me', label: 'Why Me' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
]

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50

  const sections = [
    'home',
    'about',
    'experience',
    'journey',
    'projects',
    'why-me',
    'services',
    'contact',
  ]

  const scrollPosition = window.scrollY + 150

  for (const id of sections) {
    const section = document.getElementById(id)

    if (!section) continue

    const top = section.offsetTop
    const height = section.offsetHeight

    if (
      scrollPosition >= top &&
      scrollPosition < top + height
    ) {
      activeSection.value = id
      break
    }
  }
}

const scrollToSection = (id) => {
  const element = document.getElementById(id)

  if (!element) return

  element.scrollIntoView({
    behavior: 'smooth',
    block: 'start',
  })
}

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

const handleMobileNavigation = (id) => {
  isMenuOpen.value = false

  setTimeout(() => {
    scrollToSection(id)
  }, 150)
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)

  gsap.from('.navbar', {
    y: -80,
    opacity: 0,
    duration: 1,
    ease: 'power3.out',
  })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 16px;
  left: 50%;
  transform: translateX(-50%);
  width: min(1200px, calc(100% - 32px));
  z-index: 1000;

  transition: all 0.35s ease;
}

.navbar.scrolled {
  top: 10px;
}

.container {
  display: flex;
  align-items: center;
  justify-content: space-between;

  padding: 14px 24px;

  backdrop-filter: blur(18px);
  background: rgba(24, 24, 27, 0.65);

  border: 1px solid rgba(255, 255, 255, 0.08);

  border-radius: 20px;

  box-shadow:
    0 10px 40px rgba(0, 0, 0, 0.3),
    inset 0 1px 0 rgba(255,255,255,0.05);
}

.logo {
  text-decoration: none;
  font-size: 1.3rem;
  font-weight: 800;
  letter-spacing: 1px;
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

.dot {
  color: #06b6d4;
}

.desktop-nav {
  display: flex;
  align-items: center;
  gap: 1.8rem;
}

.nav-link {
  position: relative;
  text-decoration: none;
  color: #fafafa;
  font-size: 0.95rem;
  transition: 0.3s ease;
}

.nav-link:hover {
  color: #6366f1;
}

.nav-link::after {
  content: '';

  position: absolute;
  left: 0;
  bottom: -8px;

  width: 0%;
  height: 2px;

  border-radius: 10px;

  background: linear-gradient(
    90deg,
    #6366f1,
    #06b6d4
  );

  transition: width 0.3s ease;
}

.nav-link:hover::after,
.nav-link.active::after {
  width: 100%;
}

.active {
  color: #6366f1;
}

.actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.icon-btn {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 38px;
  height: 38px;

  border-radius: 12px;

  color: #fafafa;
  text-decoration: none;

  background: rgba(255,255,255,0.04);

  transition: all 0.3s ease;
}

.icon-btn:hover {
  transform: translateY(-3px);

  background: rgba(99,102,241,0.2);

  color: #6366f1;
}

.mobile-menu-btn {
  display: none;

  background: transparent;
  border: none;
  color: white;

  cursor: pointer;
}

.mobile-menu {
  margin-top: 12px;

  padding: 20px;

  border-radius: 20px;

  backdrop-filter: blur(18px);

  background: rgba(24, 24, 27, 0.95);

  border: 1px solid rgba(255,255,255,0.08);

  display: flex;
  flex-direction: column;
  gap: 18px;
}

.mobile-link {
  text-decoration: none;
  color: white;

  font-size: 1rem;

  transition: 0.3s;
}

.mobile-link:hover {
  color: #6366f1;
}

.mobile-socials {
  display: flex;
  gap: 14px;

  padding-top: 10px;
  border-top: 1px solid rgba(255,255,255,0.08);
}

.mobile-socials a {
  color: white;
}

.menu-enter-active,
.menu-leave-active {
  transition: all 0.3s ease;
}

.menu-enter-from,
.menu-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

@media (max-width: 900px) {
  .desktop-nav {
    display: none;
  }

  .mobile-menu-btn {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .icon-btn {
    display: none;
  }

  .container {
    padding: 14px 18px;
  }
}
</style>