<template>
  <section class="services-section">
    <div class="container">
      <!-- Header -->
      <div
        class="section-header"
        data-aos="fade-up"
      >
        <span class="section-tag">
          How Can I Help You?
        </span>

        <h2 class="section-title">
          Services That Turn Ideas Into
          <span class="gradient-text">
            Successful Products
          </span>
        </h2>

        <p class="section-description">
          Whether you're a startup, business owner, or entrepreneur,
          I can help you build scalable digital solutions that solve
          real problems and create business value.
        </p>
      </div>

      <!-- Services Grid -->
      <div class="services-grid">
        <div
          v-for="(service, index) in services"
          :key="service.title"
          class="service-card"
          data-aos="zoom-in-up"
          :data-aos-delay="index * 100"
        >
          <div class="icon-wrapper">
            <component
              :is="service.icon"
              :size="32"
            />
          </div>

          <h3>
            {{ service.title }}
          </h3>

          <p>
            {{ service.description }}
          </p>

          <ul class="service-features">
            <li
              v-for="feature in service.features"
              :key="feature"
            >
              <CheckCircle :size="16" />
              {{ feature }}
            </li>
          </ul>

          <div class="card-footer">
            <span class="starting-from">
              Starting From
            </span>

            <strong>
              Custom Quote
            </strong>
          </div>
        </div>
      </div>

      <!-- Process Section -->
      <div
        class="process-section"
        data-aos="fade-up"
      >
        <h3>
          My Development Process
        </h3>

        <div class="process-grid">
          <div
            v-for="step in process"
            :key="step.number"
            class="process-card"
          >
            <div class="step-number">
              {{ step.number }}
            </div>

            <h4>
              {{ step.title }}
            </h4>

            <p>
              {{ step.description }}
            </p>
          </div>
        </div>
      </div>

      <!-- CTA -->
      <div
        class="cta-section"
        data-aos="zoom-in"
      >
        <div class="cta-glow"></div>

        <h3>
          Have A Project In Mind?
        </h3>

        <p>
          Let's discuss your idea and build something
          amazing together.
        </p>

        <a
          href="#contact"
          class="cta-button"
          @click.prevent="scrollToContact"
        >
          Let's Talk
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
import {
  Smartphone,
  Globe,
  Server,
  Briefcase,
  CheckCircle
} from 'lucide-vue-next'

const services = [
  {
    title: 'Mobile App Development',
    icon: Smartphone,
    description:
      'Cross-platform mobile applications using Flutter with modern UI, excellent performance, and scalable architecture.',

    features: [
      'Flutter Development',
      'Android Applications',
      'Cross Platform Apps',
      'State Management',
      'Offline Support',
    ],
  },

  {
    title: 'Frontend Development',
    icon: Globe,
    description:
      'Modern web applications and responsive websites built with Vue 3 and the latest frontend technologies.',

    features: [
      'Vue 3 Applications',
      'Responsive Design',
      'Single Page Apps',
      'Performance Optimization',
      'Modern UI/UX',
    ],
  },

  {
    title: 'Backend Development',
    icon: Server,
    description:
      'Scalable backend systems, REST APIs, database design, and business logic development using Python.',

    features: [
      'Django Development',
      'REST APIs',
      'Database Design',
      'Authentication',
      'Business Automation',
    ],
  },

  {
    title: 'Technical Consulting',
    icon: Briefcase,
    description:
      'Architecture planning, project guidance, code reviews, and performance improvements for existing systems.',

    features: [
      'System Architecture',
      'Project Planning',
      'Code Reviews',
      'Performance Audit',
      'Best Practices',
    ],
  },
]

const process = [
  {
    number: '01',
    title: 'Discovery',
    description:
      'Understand business requirements, goals, and project scope.',
  },

  {
    number: '02',
    title: 'Planning',
    description:
      'Create technical architecture and implementation roadmap.',
  },

  {
    number: '03',
    title: 'Development',
    description:
      'Build scalable, maintainable, and high-quality solutions.',
  },

  {
    number: '04',
    title: 'Launch',
    description:
      'Testing, deployment, optimization, and ongoing support.',
  },
]

const scrollToContact = () => {
  const section = document.getElementById('contact')

  if (!section) return

  section.scrollIntoView({
    behavior: 'smooth',
  })
}
</script>

<style scoped>
.services-section {
  position: relative;
  padding: 120px 8%;
}

.container {
  max-width: 1400px;
  margin: auto;
}

/* Header */

.section-header {
  text-align: center;
  margin-bottom: 80px;
}

.section-tag {
  display: inline-block;

  padding: 10px 18px;

  border-radius: 999px;

  background: rgba(255,255,255,.04);

  border: 1px solid rgba(255,255,255,.08);

  color: #06b6d4;

  font-size: .9rem;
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
  max-width: 760px;

  margin: 20px auto 0;

  color: #a1a1aa;

  line-height: 1.9;
}

/* Services */

.services-grid {
  display: grid;

  grid-template-columns: repeat(
    auto-fit,
    minmax(300px, 1fr)
  );

  gap: 28px;

  margin-bottom: 100px;
}

.service-card {
  position: relative;

  padding: 32px;

  border-radius: 28px;

  background: rgba(255,255,255,.03);

  border: 1px solid rgba(255,255,255,.08);

  backdrop-filter: blur(20px);

  overflow: hidden;

  transition: all .35s ease;
}

.service-card::before {
  content: '';

  position: absolute;

  inset: 0;

  opacity: 0;

  transition: opacity .3s ease;

  background:
    radial-gradient(
      circle at top,
      rgba(99,102,241,.2),
      transparent 70%
    );
}

.service-card:hover::before {
  opacity: 1;
}

.service-card:hover {
  transform: translateY(-10px);

  border-color: rgba(
    99,
    102,
    241,
    .4
  );

  box-shadow:
    0 20px 40px rgba(
      99,
      102,
      241,
      .15
    );
}

.icon-wrapper {
  width: 70px;
  height: 70px;

  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 20px;

  margin-bottom: 24px;

  color: white;

  background: linear-gradient(
    135deg,
    #6366f1,
    #8b5cf6
  );
}

.service-card h3 {
  margin-bottom: 16px;
  font-size: 1.4rem;
}

.service-card p {
  color: #a1a1aa;
  line-height: 1.8;
}

.service-features {
  list-style: none;

  padding: 0;
  margin: 24px 0;
}

.service-features li {
  display: flex;
  align-items: center;
  gap: 10px;

  margin-bottom: 12px;

  color: #d4d4d8;
}

.service-features svg {
  color: #06b6d4;
}

.card-footer {
  margin-top: auto;

  padding-top: 20px;

  border-top: 1px solid rgba(
    255,
    255,
    255,
    .08
  );

  display: flex;
  justify-content: space-between;
  align-items: center;
}

.starting-from {
  color: #a1a1aa;
  font-size: .9rem;
}

/* Process */

.process-section {
  margin-bottom: 100px;
}

.process-section h3 {
  text-align: center;

  margin-bottom: 50px;

  font-size: 2rem;
}

.process-grid {
  display: grid;

  grid-template-columns: repeat(
    auto-fit,
    minmax(250px, 1fr)
  );

  gap: 24px;
}

.process-card {
  text-align: center;

  padding: 30px;

  border-radius: 24px;

  background: rgba(255,255,255,.03);

  border: 1px solid rgba(255,255,255,.08);
}

.step-number {
  width: 60px;
  height: 60px;

  margin: auto auto 20px;

  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 50%;

  font-weight: 700;

  background: linear-gradient(
    135deg,
    #6366f1,
    #06b6d4
  );
}

.process-card h4 {
  margin-bottom: 12px;
}

.process-card p {
  color: #a1a1aa;
  line-height: 1.8;
}

/* CTA */

.cta-section {
  position: relative;

  overflow: hidden;

  text-align: center;

  padding: 80px 40px;

  border-radius: 32px;

  background: rgba(255,255,255,.03);

  border: 1px solid rgba(255,255,255,.08);
}

.cta-glow {
  position: absolute;

  width: 400px;
  height: 400px;

  top: -200px;
  left: 50%;

  transform: translateX(-50%);

  border-radius: 50%;

  background: rgba(
    99,
    102,
    241,
    .2
  );

  filter: blur(120px);
}

.cta-section h3 {
  position: relative;

  font-size: 2.5rem;

  margin-bottom: 16px;
}

.cta-section p {
  position: relative;

  color: #a1a1aa;

  margin-bottom: 30px;
}

.cta-button {
  position: relative;

  display: inline-block;

  text-decoration: none;

  color: white;

  padding: 16px 30px;

  border-radius: 14px;

  font-weight: 600;

  background: linear-gradient(
    135deg,
    #6366f1,
    #8b5cf6
  );

  transition: all .3s ease;
}

.cta-button:hover {
  transform: translateY(-4px);
}

/* Responsive */

@media (max-width: 992px) {
  .services-section {
    padding: 100px 6%;
  }
}

@media (max-width: 768px) {
  .section-title {
    font-size: 2.2rem;
  }

  .cta-section {
    padding: 60px 24px;
  }

  .cta-section h3 {
    font-size: 2rem;
  }
}

@media (max-width: 500px) {
  .services-grid {
    grid-template-columns: 1fr;
  }

  .process-grid {
    grid-template-columns: 1fr;
  }

  .cta-section h3 {
    font-size: 1.6rem;
  }
}
</style>