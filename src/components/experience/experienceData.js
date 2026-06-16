import {
  Monitor,
  Smartphone,
  Database,
  Globe,
  Server,
  Wrench,
} from 'lucide-vue-next'

export const categories = [
  {
    title: 'Desktop Development',
    icon: Monitor,
    skills: [
      {
        name: 'Flutter Desktop',
        level: 90,
      },
      {
        name: 'Windows Apps',
        level: 88,
      },
      {
        name: 'Linux Apps',
        level: 82,
      },
    ],
  },

  {
    title: 'Mobile Development',
    icon: Smartphone,
    skills: [
      {
        name: 'Flutter',
        level: 95,
      },
      {
        name: 'Dart',
        level: 92,
      },
      {
        name: 'Android',
        level: 88,
      },
    ],
  },

  {
    title: 'Backend Development',
    icon: Server,
    skills: [
      {
        name: 'Python',
        level: 95,
      },
      {
        name: 'Django',
        level: 92,
      },
      {
        name: 'REST API',
        level: 90,
      },
      {
        name: 'FastAPI',
        level: 82,
      },
    ],
  },

  {
    title: 'Frontend Development',
    icon: Globe,
    skills: [
      {
        name: 'Vue 3',
        level: 88,
      },
      {
        name: 'JavaScript',
        level: 90,
      },
      {
        name: 'HTML',
        level: 95,
      },
      {
        name: 'CSS',
        level: 90,
      },
    ],
  },

  {
    title: 'Databases',
    icon: Database,
    skills: [
      {
        name: 'SQLite',
        level: 95,
      },
      {
        name: 'PostgreSQL',
        level: 88,
      },
      {
        name: 'MySQL',
        level: 85,
      },
    ],
  },

  {
    title: 'Tools & Workflow',
    icon: Wrench,
    skills: [
      {
        name: 'Git',
        level: 90,
      },
      {
        name: 'GitHub',
        level: 92,
      },
      {
        name: 'VS Code',
        level: 95,
      },
      {
        name: 'Linux',
        level: 80,
      },
    ],
  },
]

export const technologies = [
  {
    category: 'Programming Languages',
    items: [
      'Dart',
      'Python',
      'JavaScript',
    ],
  },

  {
    category: 'Frontend Development',
    items: [
      'Vue 3',
      'HTML',
      'CSS',
      'SCSS',
      'jQuery',
    ],
  },

  {
    category: 'Backend Development',
    items: [
      'Django',
      'DRF',
      'REST API',
      'Strapi',
    ],
  },

  {
    category: 'Mobile Development',
    items: [
      'Flutter',
    ],
  },

  {
    category: 'Desktop Development',
    items: [
      'Tauri',
      'Electron',
    ],
  },

  {
    category: 'Databases',
    items: [
      'SQLite',
      'PostgreSQL',
      'Firebase',
    ],
  },

  {
    category: 'DevOps & Deployment',
    items: [
      'Git',
      'GitHub',
      'CI/CD',
      'Monolith Deployment',
      'Microservice Deployment',
      'App Publishing',
    ],
  },

  {
    category: 'Monitoring & Analytics',
    items: [
      'Grafana',
    ],
  },
]

export const stats = [
  {
    value: '10+',
    label: 'Projects Delivered',
  },
  {
    value: '8+',
    label: 'Years Learning',
  },
  {
    value: '60+',
    label: 'Technologies',
  },
  {
    value: '100%',
    label: 'Client Commitment',
  },
]

export const chartColors = [
  '#6366f1',
  '#06b6d4',
  '#8b5cf6',
  '#14b8a6',
  '#f59e0b',
]