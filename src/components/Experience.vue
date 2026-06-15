<template>
  <section
    id="experience"
    class="experience-section"
  >
    <div class="experience-container">

      <!-- Header -->
      <div
        class="section-header"
        data-aos="fade-up"
      >
        <span class="section-tag">
          Experience & Tech Stack
        </span>

        <h2 class="section-title">
          Technologies I Use To Build
          <span class="gradient-text">
            Modern Applications
          </span>
        </h2>

        <p class="section-description">
          My primary focus is building scalable desktop,
          mobile, web, and backend applications using
          modern frameworks, clean architecture, and
          industry best practices.
        </p>
      </div>

      <!-- Skill Cards -->
      <div class="skills-grid">
        <SkillCard
          v-for="(category, index) in categories"
          :key="category.title"
          :title="category.title"
          :icon="category.icon"
          :skills="category.skills"
          data-aos="zoom-in-up"
          :data-aos-delay="index * 100"
        />
      </div>

      <!-- Stats -->
      <div class="stats-section">
        <StatsGrid
          :stats="stats"
        />
      </div>

      <div class="section-divider" />

      <!-- Tech Cloud -->
      <div class="tech-section">
        <TechCloud
          :technologies="technologies"
        />
      </div>

    </div>
  </section>
</template>

<script setup>
import SkillCard from './experience/SkillCard.vue'
import StatsGrid from './experience/StatsGrid.vue'
import TechCloud from './experience/TechCloud.vue'

import {
  categories,
  technologies,
  stats,
} from './experience/experienceData'

import './experience/experience.css'
</script>