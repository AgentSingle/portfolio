<template>
  <div class="pie-legend">
    <div
      v-for="(skill, index) in skills"
      :key="skill.name"
      class="legend-item"
    >
      <div class="legend-left">
        <span
          class="legend-dot"
          :style="{
            background:
              chartColors[
                index %
                  chartColors.length
              ]
          }"
        />

        <div class="legend-content">
          <span class="legend-name">
            {{ skill.name }}
          </span>

          <span class="legend-share">
            {{ getShare(skill.level) }}%
            of category
          </span>
        </div>
      </div>

      <div class="legend-right">
        {{ skill.level }}%
      </div>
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

const total = computed(() => {
  return props.skills.reduce(
    (sum, skill) =>
      sum + skill.level,
    0
  )
})

const getShare = value => {
  return (
    (value / total.value) *
    100
  ).toFixed(1)
}
</script>

<style scoped>
.pie-legend {
  flex: 1;

  display: flex;
  flex-direction: column;

  gap: 12px;
}

.legend-item {
  display: flex;

  align-items: center;

  justify-content: space-between;

  padding: 14px 16px;

  border-radius: 14px;

  background: rgba(
    255,
    255,
    255,
    0.03
  );

  border: 1px solid rgba(
    255,
    255,
    255,
    0.06
  );

  transition: all 0.3s ease;
}

.legend-item:hover {
  transform: translateX(6px);

  border-color: rgba(
    99,
    102,
    241,
    0.3
  );

  background: rgba(
    99,
    102,
    241,
    0.06
  );
}

.legend-left {
  display: flex;

  align-items: center;

  gap: 12px;
}

.legend-dot {
  width: 14px;
  height: 14px;

  min-width: 14px;

  border-radius: 50%;

  box-shadow:
    0 0 12px currentColor;
}

.legend-content {
  display: flex;

  flex-direction: column;

  gap: 2px;
}

.legend-name {
  color: #f8fafc;

  font-size: 0.95rem;

  font-weight: 500;
}

.legend-share {
  color: #94a3b8;

  font-size: 0.75rem;
}

.legend-right {
  font-weight: 700;

  color: #06b6d4;

  font-size: 0.95rem;
}

@media (max-width: 768px) {
  .legend-item {
    padding: 12px;
  }

  .legend-name {
    font-size: 0.9rem;
  }

  .legend-share {
    font-size: 0.7rem;
  }

  .legend-right {
    font-size: 0.85rem;
  }
}
</style>