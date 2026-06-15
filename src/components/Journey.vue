<template>
  <section class="journey-section">
    <div class="container">
      <!-- Header -->
      <div
        class="section-header"
        data-aos="fade-up"
      >
        <span class="section-tag">
          My Journey
        </span>

        <h2 class="section-title">
          The Road That Brought Me
          <span class="gradient-text">
            Here
          </span>
        </h2>

        <p class="section-description">
          Every developer starts somewhere. This timeline
          highlights the milestones that shaped my journey
          into software development.
        </p>
      </div>

      <!-- Timeline -->
      <div class="timeline">
        <div class="timeline-line"></div>

        <div
          v-for="(item, index) in journey"
          :key="item.year"
          class="timeline-item"
          :class="{ reverse: index % 2 !== 0 }"
          data-aos="fade-up"
          :data-aos-delay="index * 100"
        >
          <!-- Dot -->
          <div class="timeline-dot">
            <div class="dot-glow"></div>
          </div>

          <!-- Card -->
          <div class="timeline-card">
            <div class="year">
              {{ item.year }}
            </div>

            <h3>
              {{ item.title }}
            </h3>

            <p>
              {{ item.description }}
            </p>

            <div class="technologies">
              <span
                v-for="tech in item.tech"
                :key="tech"
                class="tech-chip"
              >
                {{ tech }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Current Status -->
      <div
        class="current-status"
        data-aos="zoom-in"
      >
        <div class="status-card">
          <div class="pulse"></div>

          <h3>
            Current Mission 🚀
          </h3>

          <p>
            Building modern mobile, web, and backend
            applications while helping businesses
            automate workflows and grow through
            technology.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const journey = [
  {
    year: '2020',
    title: 'Started Programming',
    description:
      'Began exploring software development and programming fundamentals. Learned logical thinking and problem solving.',
    tech: ['Programming Basics', 'Logic Building'],
  },

  {
    year: '2021',
    title: 'Python Journey',
    description:
      'Focused on Python development, automation scripts, data processing, and backend fundamentals.',
    tech: ['Python', 'Automation'],
  },

  {
    year: '2022',
    title: 'Backend Development',
    description:
      'Started building backend applications using Django and REST APIs while learning database design.',
    tech: ['Django', 'REST API', 'SQLite'],
  },

  {
    year: '2023',
    title: 'Mobile Development',
    description:
      'Entered Flutter development and started building cross-platform mobile applications.',
    tech: ['Flutter', 'Dart', 'Android'],
  },

  {
    year: '2024',
    title: 'Full Stack Development',
    description:
      'Expanded expertise into frontend development, system architecture, and complete business applications.',
    tech: ['Vue 3', 'Flutter', 'Django'],
  },

  {
    year: '2025',
    title: 'Freelance Developer',
    description:
      'Started building professional solutions for clients including inventory systems, medicine management, and business automation platforms.',
    tech: ['Freelancing', 'Consulting', 'Product Development'],
  },
]
</script>

<style scoped>
.journey-section {
  position: relative;
  padding: 120px 8%;
}

.container {
  max-width: 1400px;
  margin: 0 auto;
}

.section-header {
  text-align: center;
  margin-bottom: 100px;
}

.section-tag {
  display: inline-block;

  padding: 10px 18px;

  border-radius: 999px;

  color: #06b6d4;

  background: rgba(255,255,255,0.04);

  border: 1px solid rgba(255,255,255,0.08);

  font-size: 0.9rem;
  font-weight: 600;
}

.section-title {
  margin-top: 24px;

  font-size: clamp(2.5rem, 5vw, 4rem);

  line-height: 1.2;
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

.section-description {
  max-width: 720px;

  margin: 20px auto 0;

  color: #a1a1aa;

  line-height: 1.8;
}

/* Timeline */

.timeline {
  position: relative;
}

.timeline-line {
  position: absolute;

  left: 50%;
  top: 0;
  bottom: 0;

  width: 4px;

  transform: translateX(-50%);

  background: linear-gradient(
    to bottom,
    #6366f1,
    #06b6d4
  );

  border-radius: 999px;
}

.timeline-item {
  position: relative;

  display: flex;
  justify-content: flex-start;

  margin-bottom: 70px;
}

.timeline-item.reverse {
  justify-content: flex-end;
}

.timeline-card {
  width: 45%;

  padding: 28px;

  border-radius: 24px;

  background: rgba(255,255,255,0.03);

  backdrop-filter: blur(20px);

  border: 1px solid rgba(255,255,255,0.08);

  transition: all 0.35s ease;
}

.timeline-card:hover {
  transform: translateY(-8px);

  border-color: rgba(
    99,
    102,
    241,
    0.5
  );

  box-shadow:
    0 20px 40px rgba(
      99,
      102,
      241,
      0.15
    );
}

.timeline-dot {
  position: absolute;

  left: 50%;
  top: 35px;

  transform: translateX(-50%);

  width: 24px;
  height: 24px;

  border-radius: 50%;

  background: #6366f1;

  z-index: 5;
}

.dot-glow {
  position: absolute;

  inset: -10px;

  border-radius: 50%;

  background: rgba(
    99,
    102,
    241,
    0.4
  );

  filter: blur(10px);

  animation: pulse 2s infinite;
}

.year {
  display: inline-block;

  margin-bottom: 14px;

  padding: 8px 14px;

  border-radius: 999px;

  background: rgba(
    99,
    102,
    241,
    0.12
  );

  color: #6366f1;

  font-weight: 700;
}

.timeline-card h3 {
  margin-bottom: 14px;
  font-size: 1.4rem;
}

.timeline-card p {
  color: #a1a1aa;
  line-height: 1.8;
}

.technologies {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;

  margin-top: 20px;
}

.tech-chip {
  padding: 8px 12px;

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

  font-size: 0.85rem;
}

.current-status {
  margin-top: 80px;
}

.status-card {
  position: relative;

  text-align: center;

  padding: 40px;

  border-radius: 30px;

  background: rgba(255,255,255,0.03);

  border: 1px solid rgba(255,255,255,0.08);

  overflow: hidden;
}

.status-card h3 {
  margin-bottom: 18px;
  font-size: 1.8rem;
}

.status-card p {
  max-width: 700px;

  margin: auto;

  color: #a1a1aa;

  line-height: 1.8;
}

.pulse {
  position: absolute;

  width: 250px;
  height: 250px;

  top: -120px;
  left: 50%;

  transform: translateX(-50%);

  background: rgba(
    99,
    102,
    241,
    0.2
  );

  border-radius: 50%;

  filter: blur(90px);
}

@keyframes pulse {
  0% {
    transform: scale(0.9);
    opacity: 0.6;
  }

  50% {
    transform: scale(1.2);
    opacity: 1;
  }

  100% {
    transform: scale(0.9);
    opacity: 0.6;
  }
}

/* Responsive */

@media (max-width: 992px) {
  .timeline-line {
    left: 25px;
  }

  .timeline-dot {
    left: 25px;
  }

  .timeline-item,
  .timeline-item.reverse {
    justify-content: flex-end;
  }

  .timeline-card {
    width: calc(100% - 70px);
  }
}

@media (max-width: 768px) {
  .journey-section {
    padding: 100px 6%;
  }

  .section-title {
    font-size: 2.2rem;
  }

  .timeline-card {
    padding: 22px;
  }

  .status-card {
    padding: 30px 20px;
  }
}

@media (max-width: 500px) {
  .timeline-card h3 {
    font-size: 1.2rem;
  }

  .status-card h3 {
    font-size: 1.4rem;
  }
}
</style>