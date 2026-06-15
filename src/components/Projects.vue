<template>
  <section class="projects-section">
    <div class="container">
      <!-- Header -->
      <div
        class="section-header"
        data-aos="fade-up"
      >
        <span class="section-tag">
          My Projects
        </span>

        <h2 class="section-title">
          Things I've Built With
          <span class="gradient-text">
            Passion & Purpose
          </span>
        </h2>

        <p class="section-description">
          A collection of products, systems, and business
          solutions that I've designed and developed.
        </p>
      </div>

      <!-- Featured Project -->
      <div
        class="featured-project"
        data-aos="fade-up"
      >
        <div class="featured-image">
          <img
            src="https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=1200&q=80"
            alt="Medicine Management System"
          />
        </div>

        <div class="featured-content">
          <span class="featured-badge">
            Featured Project
          </span>

          <h3>
            Medicine Management System
          </h3>

          <p>
            A complete inventory and pharmacy management
            solution including stock tracking, billing,
            purchase management, reporting, expiry alerts,
            barcode support, and business analytics.
          </p>

          <div class="tech-stack">
            <span>Flutter</span>
            <span>Django</span>
            <span>SQLite</span>
            <span>REST API</span>
          </div>

          <div class="project-actions">
            <a
              href="#"
              class="btn btn-primary"
            >
              <ExternalLink :size="18" />
              Live Demo
            </a>

            <a
              href="#"
              class="btn btn-secondary"
            >
              <Github :size="18" />
              GitHub
            </a>
          </div>
        </div>
      </div>

      <!-- Project Grid -->
      <div class="projects-grid">
        <div
          v-for="(project, index) in projects"
          :key="project.title"
          class="project-card"
          data-aos="zoom-in-up"
          :data-aos-delay="index * 100"
        >
          <div class="project-image">
            <img
              :src="project.image"
              :alt="project.title"
            />

            <div class="overlay">
              <a
                href="#"
                class="overlay-btn"
              >
                <ExternalLink :size="18" />
              </a>

              <a
                href="#"
                class="overlay-btn"
              >
                <Github :size="18" />
              </a>
            </div>
          </div>

          <div class="project-body">
            <h3>
              {{ project.title }}
            </h3>

            <p>
              {{ project.description }}
            </p>

            <div class="tech-stack">
              <span
                v-for="tech in project.tech"
                :key="tech"
              >
                {{ tech }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- More Projects CTA -->
      <div
        class="more-projects"
        data-aos="fade-up"
      >
        <h3>
          Interested in seeing more?
        </h3>

        <p>
          Explore additional projects and code samples
          on my GitHub profile.
        </p>

        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          class="github-btn"
        >
          <Github :size="20" />
          Visit GitHub
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
import {
  Github,
  ExternalLink
} from 'lucide-vue-next'

const projects = [
  {
    title: 'Refelance',
    description:
      'A referral platform connecting job seekers, freelancers, and businesses through a streamlined referral process.',

    image:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000&q=80',

    tech: [
      'Flutter',
      'Python',
      'Django',
    ],
  },

  {
    title: 'Attendance Management System',
    description:
      'Track employee attendance, leave management, reporting, and workforce analytics in one centralized platform.',

    image:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1000&q=80',

    tech: [
      'Flutter',
      'Django',
      'SQLite',
    ],
  },

  {
    title: 'Inventory Management System',
    description:
      'Inventory tracking system with stock movement, purchase management, and business reporting.',

    image:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1000&q=80',

    tech: [
      'Flutter',
      'SQLite',
      'REST API',
    ],
  },

  {
    title: 'Expense Tracker',
    description:
      'Business expense and accounting tracker with category management and analytics dashboard.',

    image:
      'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1000&q=80',

    tech: [
      'Vue 3',
      'Python',
      'PostgreSQL',
    ],
  },

  {
    title: 'Employee Portal',
    description:
      'Employee self-service portal with attendance, profile management, documents, and notifications.',

    image:
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1000&q=80',

    tech: [
      'Vue 3',
      'Django',
      'REST API',
    ],
  },

  {
    title: 'Reporting Dashboard',
    description:
      'Interactive business dashboard for visualizing reports, KPIs, and operational metrics.',

    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&q=80',

    tech: [
      'Vue 3',
      'Chart.js',
      'Python',
    ],
  },
]
</script>

<style scoped>
.projects-section {
  padding: 120px 8%;
  position: relative;
}

.container {
  max-width: 1400px;
  margin: auto;
}

.section-header {
  text-align: center;
  margin-bottom: 80px;
}

.section-tag {
  display: inline-block;

  padding: 10px 18px;

  border-radius: 999px;

  background: rgba(255,255,255,0.04);

  border: 1px solid rgba(255,255,255,0.08);

  color: #06b6d4;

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
  max-width: 700px;

  margin: 20px auto 0;

  color: #a1a1aa;

  line-height: 1.8;
}

/* Featured Project */

.featured-project {
  display: grid;
  grid-template-columns: 1.1fr 1fr;

  gap: 40px;

  margin-bottom: 80px;

  padding: 30px;

  border-radius: 28px;

  background: rgba(255,255,255,0.03);

  border: 1px solid rgba(255,255,255,0.08);

  backdrop-filter: blur(20px);
}

.featured-image img {
  width: 100%;
  height: 100%;

  min-height: 350px;

  object-fit: cover;

  border-radius: 20px;
}

.featured-content {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.featured-badge {
  display: inline-block;

  width: fit-content;

  margin-bottom: 20px;

  padding: 8px 14px;

  border-radius: 999px;

  background: rgba(
    99,
    102,
    241,
    0.15
  );

  color: #6366f1;

  font-size: 0.85rem;
  font-weight: 700;
}

.featured-content h3 {
  font-size: 2rem;
  margin-bottom: 16px;
}

.featured-content p {
  color: #a1a1aa;
  line-height: 1.9;
}

/* Project Grid */

.projects-grid {
  display: grid;

  grid-template-columns: repeat(
    auto-fit,
    minmax(340px, 1fr)
  );

  gap: 30px;
}

.project-card {
  overflow: hidden;

  border-radius: 24px;

  background: rgba(255,255,255,0.03);

  border: 1px solid rgba(255,255,255,0.08);

  backdrop-filter: blur(20px);

  transition: all 0.35s ease;
}

.project-card:hover {
  transform: translateY(-10px);

  border-color: rgba(
    99,
    102,
    241,
    0.4
  );

  box-shadow:
    0 20px 40px rgba(
      99,
      102,
      241,
      0.15
    );
}

.project-image {
  position: relative;
  overflow: hidden;
}

.project-image img {
  width: 100%;
  height: 240px;

  object-fit: cover;

  transition: transform 0.4s ease;
}

.project-card:hover img {
  transform: scale(1.08);
}

.overlay {
  position: absolute;
  inset: 0;

  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px;

  opacity: 0;

  background: rgba(
    0,
    0,
    0,
    0.5
  );

  transition: all 0.3s ease;
}

.project-card:hover .overlay {
  opacity: 1;
}

.overlay-btn {
  width: 50px;
  height: 50px;

  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 50%;

  color: white;

  background: rgba(
    255,
    255,
    255,
    0.1
  );

  transition: all 0.3s ease;
}

.overlay-btn:hover {
  background: #6366f1;
}

.project-body {
  padding: 24px;
}

.project-body h3 {
  margin-bottom: 14px;
}

.project-body p {
  color: #a1a1aa;
  line-height: 1.8;
}

.tech-stack {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;

  margin-top: 20px;
}

.tech-stack span {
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

/* Buttons */

.project-actions {
  display: flex;
  gap: 16px;

  margin-top: 24px;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;

  text-decoration: none;

  padding: 12px 18px;

  border-radius: 12px;

  transition: all 0.3s ease;
}

.btn-primary {
  color: white;

  background: linear-gradient(
    135deg,
    #6366f1,
    #8b5cf6
  );
}

.btn-secondary {
  color: white;

  border: 1px solid rgba(
    255,
    255,
    255,
    0.1
  );
}

.btn:hover {
  transform: translateY(-3px);
}

/* More Projects */

.more-projects {
  margin-top: 80px;

  text-align: center;
}

.more-projects h3 {
  margin-bottom: 10px;
}

.more-projects p {
  color: #a1a1aa;
}

.github-btn {
  margin-top: 24px;

  display: inline-flex;
  align-items: center;
  gap: 10px;

  text-decoration: none;

  padding: 14px 22px;

  border-radius: 14px;

  color: white;

  background: linear-gradient(
    135deg,
    #6366f1,
    #8b5cf6
  );

  transition: all 0.3s ease;
}

.github-btn:hover {
  transform: translateY(-4px);
}

@media (max-width: 992px) {
  .featured-project {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .projects-section {
    padding: 100px 6%;
  }

  .projects-grid {
    grid-template-columns: 1fr;
  }

  .featured-content h3 {
    font-size: 1.6rem;
  }
}

@media (max-width: 500px) {
  .project-actions {
    flex-direction: column;
  }
}
</style>