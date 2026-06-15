<template>
  <div
    class="tech-cloud-wrapper"
    data-aos="fade-up"
  >
    <div class="tech-cloud-header">
      <span class="section-badge">
        Technology Ecosystem
      </span>

      <h3 class="cloud-title">
        Tools & Technologies I Work With
      </h3>

      <p class="cloud-description">
        A collection of technologies, frameworks,
        databases, and tools that I use to build
        scalable desktop, mobile, web, and backend
        applications.
      </p>
    </div>

    <div class="tech-cloud">
      <span
        v-for="tech in technologies"
        :key="tech"
        class="tech-chip"
      >
        {{ tech }}
      </span>
    </div>
  </div>
</template>

<script setup>
defineProps({
  technologies: {
    type: Array,
    required: true,
  },
})
</script>

<style scoped>
.tech-cloud-wrapper {
  margin-top: 80px;
}

.tech-cloud-header {
  text-align: center;

  margin-bottom: 40px;
}

.section-badge {
  display: inline-flex;

  align-items: center;

  padding: 10px 18px;

  border-radius: 999px;

  background: rgba(
    255,
    255,
    255,
    0.04
  );

  border: 1px solid rgba(
    255,
    255,
    255,
    0.08
  );

  color: #06b6d4;

  font-size: 0.85rem;

  font-weight: 600;
}

.cloud-title {
  margin-top: 20px;

  font-size: 1.8rem;

  font-weight: 700;

  color: #f8fafc;
}

.cloud-description {
  max-width: 700px;

  margin: 14px auto 0;

  color: #94a3b8;

  line-height: 1.8;
}

.tech-cloud {
  display: flex;

  justify-content: center;

  flex-wrap: wrap;

  gap: 14px;
}

.tech-chip {
  position: relative;

  padding: 12px 18px;

  border-radius: 999px;

  background: rgba(
    255,
    255,
    255,
    0.04
  );

  border: 1px solid rgba(
    255,
    255,
    255,
    0.08
  );

  color: #e2e8f0;

  font-size: 0.95rem;

  font-weight: 500;

  backdrop-filter: blur(10px);

  cursor: default;

  overflow: hidden;

  transition: all 0.35s ease;
}

.tech-chip::before {
  content: '';

  position: absolute;

  inset: 0;

  background:
    linear-gradient(
      135deg,
      rgba(
        99,
        102,
        241,
        0.15
      ),
      rgba(
        6,
        182,
        212,
        0.15
      )
    );

  opacity: 0;

  transition: opacity 0.35s ease;
}

.tech-chip:hover {
  transform:
    translateY(-4px)
    scale(1.05);

  border-color: rgba(
    99,
    102,
    241,
    0.35
  );

  color: #ffffff;

  box-shadow:
    0 10px 25px rgba(
      99,
      102,
      241,
      0.15
    );
}

.tech-chip:hover::before {
  opacity: 1;
}

.tech-chip {
  position: relative;
  z-index: 1;
}

@media (max-width: 768px) {
  .cloud-title {
    font-size: 1.5rem;
  }

  .cloud-description {
    font-size: 0.95rem;
  }

  .tech-cloud {
    justify-content: flex-start;
  }

  .tech-chip {
    font-size: 0.85rem;

    padding: 10px 16px;
  }
}
</style>