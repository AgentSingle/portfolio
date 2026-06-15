<template>
  <Transition name="scroll-fade">
    <button
      v-show="showButton"
      class="scroll-bottom-btn"
      @click="scrollToBottom"
      aria-label="Scroll to bottom"
    >
      <ChevronDown :size="22" />
    </button>
  </Transition>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { ChevronDown } from 'lucide-vue-next'

const showButton = ref(true)

const handleScroll = () => {
  const scrollTop = window.scrollY
  const viewportHeight = window.innerHeight
  const documentHeight = document.documentElement.scrollHeight

  // Hide button when user reaches near bottom
  showButton.value =
    scrollTop + viewportHeight < documentHeight - 200
}

const scrollToBottom = () => {
  window.scrollTo({
    top: document.documentElement.scrollHeight,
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
.scroll-bottom-btn {
  position: fixed;

  right: 30px;
  bottom: 30px;

  width: 56px;
  height: 56px;

  display: flex;
  align-items: center;
  justify-content: center;

  z-index: 999;

  cursor: pointer;

  border: none;
  outline: none;

  color: white;

  border-radius: 18px;

  backdrop-filter: blur(20px);

  background: linear-gradient(
    135deg,
    #06b6d4,
    #0891b2
  );

  box-shadow:
    0 10px 30px rgba(
      6,
      182,
      212,
      0.35
    );

  transition: all 0.3s ease;
}

.scroll-bottom-btn:hover {
  transform: translateY(-6px);

  box-shadow:
    0 15px 40px rgba(
      6,
      182,
      212,
      0.45
    );
}

.scroll-bottom-btn:active {
  transform: scale(0.95);
}

/* Transition */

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
  .scroll-bottom-btn {
    width: 50px;
    height: 50px;

    right: 20px;
    bottom: 20px;
  }
}

@media (max-width: 500px) {
  .scroll-bottom-btn {
    width: 46px;
    height: 46px;

    right: 16px;
    bottom: 16px;

    border-radius: 14px;
  }
}
</style>