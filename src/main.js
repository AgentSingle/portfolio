import { createApp } from 'vue'
import App from './App.vue'


import AOS from 'aos'
import 'aos/dist/aos.css'

import Lenis from '@studio-freight/lenis'

import './styles/main.css'

const app = createApp(App)

app.mount('#app')

AOS.init({
  duration: 800,
  easing: 'ease-out-cubic',
  once: true,
  offset: 80,
  delay: 0,
  mirror: false,
  throttleDelay: 99,
  disable: window.innerWidth < 768,
})

const lenis = new Lenis({
  duration: 1.2,
  smoothWheel: true,
  wheelMultiplier: 1,
  touchMultiplier: 2,
})

function raf(time) {
  lenis.raf(time)
  requestAnimationFrame(raf)
}

requestAnimationFrame(raf)