<template>
  <footer class="footer">
    <!-- Background Effects -->
    <div class="footer-glow footer-glow-1"></div>
    <div class="footer-glow footer-glow-2"></div>

    <div class="container">
      <!-- Top Section -->
      <div class="footer-top">
        <!-- Brand -->
        <div class="footer-brand">
          <h2 class="logo">
            Sudipta<span>.</span>
          </h2>

          <p>
            Freelance Software Developer specializing in
            Flutter, Vue.js, Python, and Django.
            Building scalable applications and business
            solutions that create real impact.
          </p>

          <div class="social-links">
            <a
              href="https://github.com/your-username"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <Github :size="20" />
            </a>

            <a
              href="https://linkedin.com/in/your-profile"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin :size="20" />
            </a>

            <a
              href="mailto:sudipta@example.com"
              aria-label="Email"
            >
              <Mail :size="20" />
            </a>

            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter"
            >
              <Twitter :size="20" />
            </a>
          </div>
        </div>

        <!-- Quick Links -->
        <div class="footer-column">
          <h3>
            Navigation
          </h3>

          <ul>
            <li>
              <a
                href="#hero"
                @click.prevent="scrollToSection('hero')"
              >
                Home
              </a>
            </li>

            <li>
              <a
                href="#about"
                @click.prevent="scrollToSection('about')"
              >
                About
              </a>
            </li>

            <li>
              <a
                href="#experience"
                @click.prevent="scrollToSection('experience')"
              >
                Experience
              </a>
            </li>

            <li>
              <a
                href="#projects"
                @click.prevent="scrollToSection('projects')"
              >
                Projects
              </a>
            </li>

            <li>
              <a
                href="#contact"
                @click.prevent="scrollToSection('contact')"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>

        <!-- Services -->
        <div class="footer-column">
          <h3>
            Services
          </h3>

          <ul>
            <li>Flutter Development</li>
            <li>Vue.js Development</li>
            <li>Django Backend</li>
            <li>REST API Development</li>
            <li>Technical Consulting</li>
          </ul>
        </div>

        <!-- Contact -->
        <div class="footer-column">
          <h3>
            Contact
          </h3>

          <ul class="contact-list">
            <li>
              <MapPin :size="16" />
              Kolkata, India
            </li>

            <li>
              <Phone :size="16" />
              +91 XXXXX XXXXX
            </li>

            <li>
              <Mail :size="16" />
              sudipta@example.com
            </li>
          </ul>
        </div>
      </div>

      <!-- Divider -->
      <div class="divider"></div>

      <!-- Bottom -->
      <div class="footer-bottom">
        <p>
          © {{ currentYear }}
          Sudipta Ghosh.
          All Rights Reserved.
        </p>

        <p>
          Crafted with ❤️ using Vue 3
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import {
  Github,
  Linkedin,
  Twitter,
  Mail,
  Phone,
  MapPin
} from 'lucide-vue-next'

const currentYear = new Date().getFullYear()

const scrollToSection = (id) => {
  const section = document.getElementById(id)

  if (!section) return

  section.scrollIntoView({
    behavior: 'smooth',
  })
}
</script>

<style scoped>
.footer {
  position: relative;
  overflow: hidden;

  padding: 80px 8% 30px;

  border-top: 1px solid rgba(
    255,
    255,
    255,
    0.08
  );

  background:
    linear-gradient(
      180deg,
      rgba(255,255,255,0.01),
      rgba(255,255,255,0.03)
    );
}

.container {
  position: relative;
  z-index: 2;

  max-width: 1400px;
  margin: auto;
}

/* Top */

.footer-top {
  display: grid;

  grid-template-columns:
    2fr
    1fr
    1fr
    1fr;

  gap: 40px;
}

.footer-brand p {
  margin-top: 20px;

  max-width: 400px;

  color: #a1a1aa;

  line-height: 1.8;
}

.logo {
  font-size: 2rem;
  font-weight: 800;
}

.logo span {
  color: #6366f1;
}

/* Social */

.social-links {
  display: flex;
  gap: 14px;

  margin-top: 25px;
}

.social-links a {
  width: 46px;
  height: 46px;

  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 14px;

  color: white;

  background: rgba(
    255,
    255,
    255,
    0.05
  );

  border: 1px solid rgba(
    255,
    255,
    255,
    0.08
  );

  transition: all .3s ease;
}

.social-links a:hover {
  transform: translateY(-4px);

  background: rgba(
    99,
    102,
    241,
    0.25
  );

  border-color: rgba(
    99,
    102,
    241,
    0.4
  );
}

/* Columns */

.footer-column h3 {
  margin-bottom: 20px;

  font-size: 1.1rem;
}

.footer-column ul {
  list-style: none;
  padding: 0;
}

.footer-column li {
  margin-bottom: 14px;

  color: #a1a1aa;
}

.footer-column a {
  color: #a1a1aa;
  text-decoration: none;

  transition: color .3s ease;
}

.footer-column a:hover {
  color: white;
}

.contact-list li {
  display: flex;
  align-items: center;
  gap: 10px;
}

/* Divider */

.divider {
  margin: 50px 0 25px;

  height: 1px;

  background: rgba(
    255,
    255,
    255,
    0.08
  );
}

/* Bottom */

.footer-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
}

.footer-bottom p {
  color: #a1a1aa;
  font-size: 0.95rem;
}

/* Background Glow */

.footer-glow {
  position: absolute;

  border-radius: 50%;

  filter: blur(120px);

  opacity: .5;
}

.footer-glow-1 {
  width: 250px;
  height: 250px;

  left: -80px;
  top: 0;

  background: rgba(
    99,
    102,
    241,
    0.18
  );
}

.footer-glow-2 {
  width: 250px;
  height: 250px;

  right: -80px;
  bottom: 0;

  background: rgba(
    6,
    182,
    212,
    0.15
  );
}

/* Responsive */

@media (max-width: 1100px) {
  .footer-top {
    grid-template-columns:
      repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .footer {
    padding: 60px 6% 25px;
  }

  .footer-top {
    grid-template-columns: 1fr;
  }

  .footer-bottom {
    flex-direction: column;
    text-align: center;
  }

  .footer-brand p {
    max-width: 100%;
  }
}

@media (max-width: 500px) {
  .logo {
    font-size: 1.7rem;
  }

  .social-links {
    flex-wrap: wrap;
  }

  .footer-bottom p {
    font-size: 0.85rem;
  }
}
</style>