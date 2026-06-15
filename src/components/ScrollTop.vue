<template>
  <Transition name="scroll-fade">
    <button
      v-show="showButton"
      class="scroll-top-btn"
      @click="scrollToTop"
      aria-label="Scroll to top"
    >
      <ChevronUp :size="22" />
    </button>
  </Transition>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { ChevronUp } from 'lucide-vue-next'

const showButton = ref(false)

const handleScroll = () => {
  showButton.value = window.scrollY > 500
}

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  })
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.scroll-top-btn {
  position: fixed;

  right: 30px;
  bottom: 100px;

  width: 56px;
  height: 56px;

  display: flex;
  align-items: center;
  justify-content: center;

  cursor: pointer;

  border: none;
  outline: none;

  z-index: 999;

  color: white;

  border-radius: 18px;

  backdrop-filter: blur(20px);

  background: linear-gradient(
    135deg,
    #6366f1,
    #8b5cf6
  );

  box-shadow:
    0 10px 30px rgba(
      99,
      102,
      241,
      0.35
    );

  transition: all 0.3s ease;
}

.scroll-top-btn:hover {
  transform: translateY(-6px);

  box-shadow:
    0 15px 40px rgba(
      99,
      102,
      241,
      0.45
    );
}

.scroll-top-btn:active {
  transform: scale(0.95);
}

/* Animation */

.scroll-fade-enter-active,
.scroll-fade-leave-active {
  transition:
    opacity 0.3s ease,
    transform 0.3s ease;
}

.scroll-fade-enter-from,
.scroll-fade-leave-to {
  opacity: 0;
  transform: translateY(20px);
}

/* Mobile */

@media (max-width: 768px) {
  .scroll-top-btn {
    width: 50px;
    height: 50px;

    right: 20px;
    bottom: 90px;
  }
}

@media (max-width: 500px) {
  .scroll-top-btn {
    width: 46px;
    height: 46px;

    right: 16px;
    bottom: 85px;

    border-radius: 14px;
  }
}
</style>