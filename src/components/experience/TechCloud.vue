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

    <div class="category-grid">
      <div
        v-for="group in technologies"
        :key="group.category"
        class="category-card"
      >
        <h4 class="category-title">
          {{ group.category }}
        </h4>

        <div class="tech-cloud">
          <span
            v-for="tech in group.items"
            :key="tech"
            class="tech-chip"
          >
            {{ tech }}
          </span>
        </div>
      </div>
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

.category-grid {
  display: grid;

  grid-template-columns:
    repeat(
      auto-fit,
      minmax(320px, 1fr)
    );

  gap: 24px;

  margin-top: 50px;
}

.category-card {
  padding: 24px;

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

  backdrop-filter: blur(12px);

  transition: all 0.3s ease;
}

.category-card:hover {
  transform: translateY(-4px);

  border-color: rgba(
    99,
    102,
    241,
    0.25
  );

  box-shadow:
    0 15px 35px rgba(
      99,
      102,
      241,
      0.08
    );
}

.category-title {
  margin-bottom: 18px;

  color: #f8fafc;

  font-size: 1rem;

  font-weight: 700;

  letter-spacing: 0.5px;
}

.category-title::after {
  content: '';

  display: block;

  width: 50px;

  height: 2px;

  margin-top: 10px;

  background:
    linear-gradient(
      90deg,
      #06b6d4,
      transparent
    );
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