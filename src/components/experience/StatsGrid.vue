<template>
  <div
    class="stats-grid"
    data-aos="fade-up"
  >
    <div
      v-for="stat in stats"
      :key="stat.label"
      class="stat-card"
    >
      <div class="stat-value">
        {{ stat.value }}
      </div>

      <div class="stat-label">
        {{ stat.label }}
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  stats: {
    type: Array,
    required: true,
  },
})
</script>

<style scoped>
.stats-grid {
  display: grid;

  grid-template-columns:
    repeat(
      auto-fit,
      minmax(220px, 1fr)
    );

  gap: 24px;

  margin-top: 80px;
}

.stat-card {
  position: relative;

  overflow: hidden;

  text-align: center;

  padding: 32px 24px;

  border-radius: 24px;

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

.stat-card::before {
  content: '';

  position: absolute;

  inset: 0;

  background:
    radial-gradient(
      circle at top,
      rgba(
        99,
        102,
        241,
        0.15
      ),
      transparent 70%
    );

  opacity: 0;

  transition: opacity 0.35s ease;
}

.stat-card:hover {
  transform: translateY(-8px);

  border-color: rgba(
    99,
    102,
    241,
    0.35
  );

  box-shadow:
    0 20px 40px rgba(
      99,
      102,
      241,
      0.15
    );
}

.stat-card:hover::before {
  opacity: 1;
}

.stat-value {
  position: relative;
  z-index: 1;

  font-size: 2.6rem;

  font-weight: 800;

  margin-bottom: 10px;

  background:
    linear-gradient(
      90deg,
      #6366f1,
      #06b6d4
    );

  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.stat-label {
  position: relative;
  z-index: 1;

  color: #94a3b8;

  font-size: 0.95rem;

  font-weight: 500;

  line-height: 1.6;
}

@media (max-width: 768px) {
  .stats-grid {
    grid-template-columns:
      repeat(
        2,
        minmax(0, 1fr)
      );

    gap: 18px;
  }

  .stat-card {
    padding: 24px 16px;
  }

  .stat-value {
    font-size: 2rem;
  }

  .stat-label {
    font-size: 0.85rem;
  }
}

@media (max-width: 500px) {
  .stats-grid {
    grid-template-columns: 1fr;
  }
}
</style>