<template>
  <div
    class="skill-card"
    data-aos="zoom-in-up"
  >
    <!-- Header -->
    <div class="card-header">
      <div class="icon-wrapper">
        <component
          :is="icon"
          :size="28"
          class="card-icon"
        />
      </div>

      <div>
        <h3 class="card-title">
          {{ title }}
        </h3>

        <p class="card-subtitle">
          Technology Distribution
        </p>
      </div>
    </div>

    <!-- Chart + Legend -->
    <div class="card-body">
      <SkillDonut
        :skills="skills"
      />

      <SkillLegend
        :skills="skills"
      />
    </div>
  </div>
</template>

<script setup>
import SkillDonut from './SkillDonut.vue'
import SkillLegend from './SkillLegend.vue'

defineProps({
  title: {
    type: String,
    required: true,
  },

  icon: {
    type: [Object, Function],
    required: true,
  },

  skills: {
    type: Array,
    required: true,
  },
})
</script>

<style scoped>
.skill-card {
  position: relative;

  padding: 28px;

  border-radius: 24px;

  overflow: hidden;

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
    0.08
  );

  backdrop-filter: blur(20px);

  transition: all 0.35s ease;
}

.skill-card::before {
  content: '';

  position: absolute;

  top: -50%;

  left: -50%;

  width: 200%;

  height: 200%;

  background:
    radial-gradient(
      circle,
      rgba(
        99,
        102,
        241,
        0.08
      ) 0%,
      transparent 70%
    );

  opacity: 0;

  transition: opacity 0.4s ease;

  pointer-events: none;
}

.skill-card:hover {
  transform: translateY(-10px);

  border-color: rgba(
    99,
    102,
    241,
    0.35
  );

  box-shadow:
    0 20px 50px rgba(
      99,
      102,
      241,
      0.15
    );
}

.skill-card:hover::before {
  opacity: 1;
}

.card-header {
  display: flex;

  align-items: center;

  gap: 16px;

  margin-bottom: 28px;
}

.icon-wrapper {
  width: 52px;

  height: 52px;

  display: flex;

  align-items: center;

  justify-content: center;

  border-radius: 14px;

  background: rgba(
    99,
    102,
    241,
    0.12
  );

  border: 1px solid rgba(
    99,
    102,
    241,
    0.2
  );
}

.card-icon {
  color: #6366f1;
}

.card-title {
  font-size: 1.2rem;

  font-weight: 700;

  color: #f8fafc;

  margin-bottom: 4px;
}

.card-subtitle {
  color: #94a3b8;

  font-size: 0.85rem;
}

.card-body {
  display: flex;

  align-items: center;

  gap: 28px;
}

@media (max-width: 768px) {
  .skill-card {
    padding: 22px;
  }

  .card-body {
    flex-direction: column;

    align-items: center;
  }

  .card-header {
    margin-bottom: 22px;
  }

  .card-title {
    font-size: 1.1rem;
  }
}
</style>