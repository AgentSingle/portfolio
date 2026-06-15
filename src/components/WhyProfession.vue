<template>
  <section class="why-section">
    <!-- Background Effects -->
    <div class="bg-orb orb-1"></div>
    <div class="bg-orb orb-2"></div>

    <div class="container">
      <!-- Header -->
      <div
        class="section-header"
        data-aos="fade-up"
      >
        <span class="section-tag">
          Why I Choose This Profession
        </span>

        <h2 class="section-title">
          More Than A Career,
          <span class="gradient-text">
            It's A Passion
          </span>
        </h2>

        <p class="section-description">
          Software development is not just my profession.
          It is my way of solving problems, creating value,
          and continuously learning something new every day.
        </p>
      </div>

      <!-- Main Story -->
      <div class="story-grid">
        <div
          class="story-card"
          data-aos="fade-right"
        >
          <div class="card-icon">
            💡
          </div>

          <h3>
            I Love Solving Problems
          </h3>

          <p>
            One of the biggest reasons I chose software
            development is the opportunity to solve
            real-world problems.
          </p>

          <p>
            Every business has challenges. Every user
            has pain points. Through technology, I can
            build solutions that make people's lives
            easier and businesses more productive.
          </p>
        </div>

        <div
          class="story-card"
          data-aos="fade-left"
        >
          <div class="card-icon">
            🚀
          </div>

          <h3>
            Technology Never Stops Evolving
          </h3>

          <p>
            I enjoy learning new frameworks,
            tools, and development techniques.
          </p>

          <p>
            Software development keeps me challenged
            and motivated because there is always
            something new to explore and improve.
          </p>
        </div>
      </div>

      <!-- Quote Block -->
      <div
        class="quote-block"
        data-aos="zoom-in"
      >
        <div class="quote-mark">
          "
        </div>

        <blockquote>
          Great software is not just about writing code.
          It is about understanding people, solving
          problems, and creating meaningful experiences.
        </blockquote>

        <span>
          — My Development Philosophy
        </span>
      </div>

      <!-- Reasons -->
      <div class="reasons-grid">
        <div
          v-for="reason in reasons"
          :key="reason.title"
          class="reason-card"
          data-aos="fade-up"
        >
          <div class="reason-icon">
            {{ reason.icon }}
          </div>

          <h3>
            {{ reason.title }}
          </h3>

          <p>
            {{ reason.description }}
          </p>
        </div>
      </div>

      <!-- Stats -->
      <div
        class="stats-grid"
        data-aos="fade-up"
      >
        <div class="stat-card">
          <h3>∞</h3>
          <p>
            Learning Mindset
          </p>
        </div>

        <div class="stat-card">
          <h3>24/7</h3>
          <p>
            Curiosity About Tech
          </p>
        </div>

        <div class="stat-card">
          <h3>100%</h3>
          <p>
            Passion For Building
          </p>
        </div>

        <div class="stat-card">
          <h3>20+</h3>
          <p>
            Real World Projects
          </p>
        </div>
      </div>

      <!-- Closing -->
      <div
        class="closing-section"
        data-aos="fade-up"
      >
        <h3>
          Why I Continue This Journey
        </h3>

        <p>
          The most rewarding part of software development
          is seeing an idea become a working product that
          people use every day.
        </p>

        <p>
          Whether it's a mobile app, business management
          system, or automation platform, I enjoy turning
          concepts into practical solutions that create
          measurable impact.
        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
const reasons = [
  {
    icon: '🧩',
    title: 'Problem Solving',
    description:
      'I enjoy breaking complex challenges into simple and efficient solutions.',
  },

  {
    icon: '📚',
    title: 'Continuous Learning',
    description:
      'Technology evolves rapidly, which means there is always something exciting to learn.',
  },

  {
    icon: '🌍',
    title: 'Real Impact',
    description:
      'Software can improve businesses, workflows, and everyday lives.',
  },

  {
    icon: '🎯',
    title: 'Creativity & Logic',
    description:
      'Development combines creativity and logical thinking in a unique way.',
  },

  {
    icon: '⚡',
    title: 'Innovation',
    description:
      'Building innovative products motivates me to improve continuously.',
  },

  {
    icon: '🤝',
    title: 'Helping Others',
    description:
      'I enjoy creating tools that help people work smarter and more efficiently.',
  },
]
</script>

<style scoped>
.why-section {
  position: relative;
  padding: 120px 8%;
  overflow: hidden;
}

.container {
  max-width: 1400px;
  margin: auto;
  position: relative;
  z-index: 2;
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

/* Story Grid */

.story-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);

  gap: 30px;

  margin-bottom: 60px;
}

.story-card {
  padding: 35px;

  border-radius: 28px;

  backdrop-filter: blur(20px);

  background: rgba(255,255,255,0.03);

  border: 1px solid rgba(255,255,255,0.08);

  transition: all .3s ease;
}

.story-card:hover {
  transform: translateY(-8px);

  border-color: rgba(
    99,
    102,
    241,
    .4
  );
}

.card-icon {
  font-size: 2.5rem;
  margin-bottom: 20px;
}

.story-card h3 {
  margin-bottom: 18px;
  font-size: 1.5rem;
}

.story-card p {
  color: #a1a1aa;
  line-height: 1.9;
  margin-bottom: 14px;
}

/* Quote */

.quote-block {
  position: relative;

  margin: 60px 0;

  padding: 50px;

  text-align: center;

  border-radius: 30px;

  background: rgba(255,255,255,0.03);

  border: 1px solid rgba(255,255,255,0.08);
}

.quote-mark {
  font-size: 5rem;
  line-height: 1;
  opacity: .2;
}

blockquote {
  font-size: 1.4rem;
  line-height: 1.8;

  max-width: 900px;

  margin: auto;
}

.quote-block span {
  display: block;
  margin-top: 20px;

  color: #06b6d4;
}

/* Reasons */

.reasons-grid {
  display: grid;

  grid-template-columns: repeat(
    auto-fit,
    minmax(280px, 1fr)
  );

  gap: 24px;

  margin-bottom: 60px;
}

.reason-card {
  padding: 28px;

  border-radius: 24px;

  background: rgba(255,255,255,0.03);

  border: 1px solid rgba(255,255,255,0.08);

  transition: all .3s ease;
}

.reason-card:hover {
  transform: translateY(-8px);

  border-color: rgba(
    99,
    102,
    241,
    .4
  );
}

.reason-icon {
  font-size: 2rem;
  margin-bottom: 16px;
}

.reason-card h3 {
  margin-bottom: 12px;
}

.reason-card p {
  color: #a1a1aa;
  line-height: 1.8;
}

/* Stats */

.stats-grid {
  display: grid;

  grid-template-columns: repeat(
    4,
    1fr
  );

  gap: 24px;

  margin-bottom: 60px;
}

.stat-card {
  text-align: center;

  padding: 30px;

  border-radius: 24px;

  background: rgba(255,255,255,0.03);

  border: 1px solid rgba(255,255,255,0.08);
}

.stat-card h3 {
  font-size: 2.5rem;

  margin-bottom: 10px;

  background: linear-gradient(
    90deg,
    #6366f1,
    #06b6d4
  );

  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.stat-card p {
  color: #a1a1aa;
}

/* Closing */

.closing-section {
  text-align: center;

  max-width: 900px;

  margin: auto;
}

.closing-section h3 {
  font-size: 2rem;
  margin-bottom: 20px;
}

.closing-section p {
  color: #a1a1aa;
  line-height: 1.9;
  margin-bottom: 18px;
}

/* Background Orbs */

.bg-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(120px);
}

.orb-1 {
  width: 350px;
  height: 350px;

  background: rgba(
    99,
    102,
    241,
    .15
  );

  top: 100px;
  left: -100px;
}

.orb-2 {
  width: 350px;
  height: 350px;

  background: rgba(
    6,
    182,
    212,
    .12
  );

  bottom: 100px;
  right: -100px;
}

/* Responsive */

@media (max-width: 992px) {
  .story-grid {
    grid-template-columns: 1fr;
  }

  .stats-grid {
    grid-template-columns: repeat(2,1fr);
  }
}

@media (max-width: 768px) {
  .why-section {
    padding: 100px 6%;
  }

  .quote-block {
    padding: 35px 20px;
  }

  blockquote {
    font-size: 1.1rem;
  }
}

@media (max-width: 500px) {
  .stats-grid {
    grid-template-columns: 1fr;
  }

  .section-title {
    font-size: 2rem;
  }

  .closing-section h3 {
    font-size: 1.5rem;
  }
}
</style>