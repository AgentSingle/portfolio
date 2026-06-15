<template>
  <section class="about-section">
    <div class="container">
      <!-- Section Header -->
      <div
        class="section-header"
        data-aos="fade-up"
      >
        <span class="section-tag">
          About Me
        </span>

        <h2 class="section-title">
          Turning Ideas Into
          <span class="gradient-text">
            Real Products
          </span>
        </h2>

        <p class="section-subtitle">
          Passionate about building scalable software,
          solving complex problems, and creating
          digital experiences that deliver value.
        </p>
      </div>

      <div class="about-content">
        <!-- Left Side -->
        <div
          class="about-image"
          data-aos="fade-right"
        >
          <div class="image-card">
            <div class="image-glow"></div>

            <img
              src="https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=800"
              alt="Developer"
            />

            <div class="experience-badge">
              <span class="years">8+</span>
              <span class="text">Years Experience</span>
            </div>
          </div>
        </div>

        <!-- Right Side -->
        <div
          class="about-details"
          data-aos="fade-left"
        >
          <h3>
            Hi, I'm Sudipta Mandal 👋
          </h3>

          <p>
            I am a freelance software developer with
            experience building Desktop & Mobile applications,
            backend systems, web applications, and
            business automation solutions.
          </p>

          <p>
            Over the years, I have worked on inventory
            systems, medicine management platforms,
            attendance systems, reporting dashboards,
            and custom business applications.
          </p>

          <p>
            My focus is always on creating maintainable,
            scalable, and user-friendly software while
            following clean architecture and best
            development practices.
          </p>

          <!-- Highlights -->
          <div class="highlights">
            <div class="highlight-card">
              <h4>Desktop & Mobile</h4>
              <span>
                Flutter Development
              </span>
            </div>

            <div class="highlight-card">
              <h4>Backend</h4>
              <span>
                Python, Django & Strapi
              </span>
            </div>

            <div class="highlight-card">
              <h4>Frontend</h4>
              <span>
                Vue 3 Applications
              </span>
            </div>

            <div class="highlight-card">
              <h4>Database</h4>
              <span>
                SQLite, PostgreSQL & Redis
              </span>
            </div>
          </div>

          <!-- Personal Stats -->
          <div class="stats">
            <div class="stat-item">
              <h3>10+</h3>
              <p>Projects Built</p>
            </div>

            <div class="stat-item">
              <h3>72+</h3>
              <p>Technologies</p>
            </div>

            <div class="stat-item">
              <h3>100%</h3>
              <p>Commitment</p>
            </div>
          </div>

          <a
            href="#projects"
            class="view-projects-btn"
            @click.prevent="scrollToProjects"
          >
            Explore My Work
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const scrollToProjects = () => {
  const section = document.getElementById('projects')

  if (!section) return

  section.scrollIntoView({
    behavior: 'smooth',
  })
}
</script>

<style scoped>
.about-section {
  position: relative;
  padding: 120px 8%;
}

.container {
  max-width: 1400px;
  margin: 0 auto;
}

.section-header {
  text-align: center;
  margin-bottom: 80px;
}

.section-tag {
  display: inline-block;

  padding: 10px 18px;

  border-radius: 999px;

  font-size: 0.9rem;
  font-weight: 600;

  color: #06b6d4;

  border: 1px solid rgba(255,255,255,0.08);

  background: rgba(255,255,255,0.04);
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

.section-subtitle {
  max-width: 700px;
  margin: 20px auto 0;

  color: #a1a1aa;
  line-height: 1.8;
}

.about-content {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 80px;
  align-items: center;
}

.image-card {
  position: relative;

  overflow: hidden;

  border-radius: 30px;

  border: 1px solid rgba(255,255,255,0.08);

  background: rgba(255,255,255,0.03);

  backdrop-filter: blur(20px);
}

.image-card img {
  width: 100%;
  height: 600px;

  object-fit: cover;
  display: block;
}

.image-glow {
  position: absolute;
  inset: 0;

  background:
    linear-gradient(
      180deg,
      transparent,
      rgba(99,102,241,0.25)
    );

  z-index: 1;
}

.experience-badge {
  position: absolute;

  bottom: 30px;
  left: 30px;

  z-index: 2;

  display: flex;
  flex-direction: column;

  padding: 20px;

  border-radius: 18px;

  background: rgba(0,0,0,0.5);

  backdrop-filter: blur(20px);
}

.years {
  font-size: 2rem;
  font-weight: 700;
}

.text {
  color: #d4d4d8;
}

.about-details h3 {
  font-size: 2rem;
  margin-bottom: 20px;
}

.about-details p {
  color: #a1a1aa;
  line-height: 1.9;
  margin-bottom: 20px;
}

.highlights {
  display: grid;
  grid-template-columns: repeat(2, 1fr);

  gap: 20px;

  margin-top: 40px;
}

.highlight-card {
  padding: 20px;

  border-radius: 18px;

  border: 1px solid rgba(255,255,255,0.08);

  background: rgba(255,255,255,0.03);

  transition: all 0.3s ease;
}

.highlight-card:hover {
  transform: translateY(-6px);

  border-color: rgba(99,102,241,0.5);
}

.highlight-card h4 {
  margin-bottom: 8px;
}

.highlight-card span {
  color: #a1a1aa;
}

.stats {
  display: flex;
  gap: 30px;

  margin-top: 40px;
}

.stat-item h3 {
  font-size: 2rem;

  background: linear-gradient(
    90deg,
    #6366f1,
    #06b6d4
  );

  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.stat-item p {
  margin-top: 5px;
  font-size: 0.9rem;
}

.view-projects-btn {
  display: inline-flex;

  margin-top: 40px;

  padding: 14px 26px;

  border-radius: 14px;

  text-decoration: none;
  font-weight: 600;

  color: white;

  background: linear-gradient(
    135deg,
    #6366f1,
    #8b5cf6
  );

  transition: all 0.3s ease;
}

.view-projects-btn:hover {
  transform: translateY(-4px);
}

@media (max-width: 992px) {
  .about-content {
    grid-template-columns: 1fr;
    gap: 50px;
  }

  .image-card img {
    height: 450px;
  }

  .stats {
    flex-wrap: wrap;
  }
}

@media (max-width: 768px) {
  .highlights {
    grid-template-columns: 1fr;
  }

  .about-section {
    padding: 80px 6%;
  }

  .image-card img {
    height: 380px;
  }

  .stats {
    justify-content: space-between;
  }
}

@media (max-width: 480px) {
  .section-title {
    font-size: 2rem;
  }

  .about-details h3 {
    font-size: 1.6rem;
  }

  .stats {
    flex-direction: column;
    gap: 20px;
  }
}
</style>