<template>
  <div
    class="skill-donut"
    :style="{
      background: pieGradient
    }"
  >
    <div class="donut-center">
      <span>{{ highestSkill }}%</span>
      <small>Top Skill</small>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { chartColors } from './experienceData'

const props = defineProps({
  skills: {
    type: Array,
    required: true,
  },
})

const highestSkill = computed(() => {
  return Math.max(
    ...props.skills.map(
      skill => skill.level
    )
  )
})

const pieGradient = computed(() => {
  const total = props.skills.reduce(
    (sum, skill) => sum + skill.level,
    0
  )

  let current = 0

  const segments = props.skills.map(
    (skill, index) => {
      const percentage =
        (skill.level / total) * 100

      const start = current

      current += percentage

      return `
        ${chartColors[index % chartColors.length]}
        ${start}%
        ${current}%
      `
    }
  )

  return `conic-gradient(${segments.join(',')})`
})
</script>

<style scoped>
.skill-donut {
  width: 170px;
  height: 170px;

  min-width: 170px;

  border-radius: 50%;

  position: relative;

  display: flex;
  align-items: center;
  justify-content: center;

  box-shadow:
    0 0 35px rgba(99, 102, 241, 0.2),
    inset 0 0 20px rgba(255, 255, 255, 0.05);

  transition:
    transform 0.4s ease,
    box-shadow 0.4s ease;
}

.skill-donut:hover {
  transform: scale(1.05) rotate(8deg);

  box-shadow:
    0 0 45px rgba(99, 102, 241, 0.35),
    inset 0 0 20px rgba(255, 255, 255, 0.08);
}

.skill-donut::before {
  content: '';

  position: absolute;

  width: 115px;
  height: 115px;

  border-radius: 50%;

  background:
    linear-gradient(
      135deg,
      rgba(15, 23, 42, 0.98),
      rgba(2, 6, 23, 0.98)
    );

  border: 1px solid rgba(
    255,
    255,
    255,
    0.08
  );

  box-shadow:
    inset 0 0 15px rgba(
      255,
      255,
      255,
      0.05
    );
}

.donut-center {
  position: relative;
  z-index: 2;

  text-align: center;
}

.donut-center span {
  display: block;

  font-size: 1.8rem;
  font-weight: 700;

  background:
    linear-gradient(
      90deg,
      #6366f1,
      #06b6d4
    );

  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.donut-center small {
  color: #94a3b8;

  font-size: 0.75rem;

  letter-spacing: 0.5px;
}

@media (max-width: 768px) {
  .skill-donut {
    width: 150px;
    height: 150px;

    min-width: 150px;
  }

  .skill-donut::before {
    width: 100px;
    height: 100px;
  }

  .donut-center span {
    font-size: 1.5rem;
  }
}
</style>