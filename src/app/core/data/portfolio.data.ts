import { PortfolioData } from '../models/portfolio.model';
import { APP_CONSTANTS } from '../constants/portfolio.constants';

export const PORTFOLIO_DATA: PortfolioData = {
  personal: {
    name: 'Priyanga R',
    role: 'Senior Software Engineer',
    tagline: 'Building modern digital experiences.',
    description:
      'Senior Software Engineer with 7 years of experience, including 5 years specializing in Angular development. I build scalable, responsive, and user-friendly applications using Angular, TypeScript, and Ionic.',
    totalExperience: 7,
    angularExperience: 5,
    email: 'your-email@example.com',
    linkedin: 'https://www.linkedin.com/',
    github: 'https://github.com/',
    resumeUrl: APP_CONSTANTS.ASSETS.RESUME,
    profileImage: '/images/profile/profile.jpg',
  },

  skills: [
    {
      title: 'Frontend Development',
      description: 'Building scalable and responsive interfaces.',
      icon: '⌘',
      skills: [
        'Angular',
        'TypeScript',
        'JavaScript',
        'HTML5',
        'CSS3',
        'SCSS'
      ]
    },
    {
      title: 'Mobile Development',
      description: 'Developing cross-platform applications.',
      icon: '▣',
      skills: ['Ionic', 'Angular', 'Responsive Design']
    },
    {
      title: 'Backend & Integration',
      description: 'Integrating frontend applications with services.',
      icon: '◇',
      skills: ['Node.js', 'REST APIs', 'MongoDB']
    },
    {
      title: 'Engineering Practices',
      description: 'Creating maintainable applications.',
      icon: '⚙',
      skills: [
        'Reusable Components',
        'Unit Testing',
        'UI/UX',
        'API Integration'
      ]
    }
  ],

  experiences: [
    {
      role: 'Senior Software Engineer',
      company: 'Current Organization',
      period: 'Current Role',
      description:
        'Developing and maintaining enterprise applications.',
      highlights: [
        'Developing responsive Angular applications.',
        'Building reusable components and integrating REST APIs.',
        'Collaborating with teams to deliver enterprise solutions.'
      ],
      technologies: ['Angular', 'TypeScript', 'SCSS', 'REST APIs']
    },
    {
      role: 'Angular & Ionic Developer',
      company: 'Previous Experience',
      period: 'Previous Role',
      description:
        'Contributed to web and cross-platform mobile applications.',
      highlights: [
        'Developed Angular-based user interfaces.',
        'Worked on Ionic applications.',
        'Implemented reusable UI components.'
      ],
      technologies: ['Angular', 'Ionic', 'JavaScript', 'TypeScript']
    }
  ],

  projects: [
    {
      number: '01',
      name: 'SIS2GO',
      category: 'Industrial Application',
      description:
        'Cross-platform application developed using Ionic and Angular.',
      contributions: [
        'Cross-platform application development',
        'Reusable UI components',
        'Responsive user interfaces'
      ],
      technologies: ['Angular', 'Ionic', 'TypeScript'],
      featured: true
    },
    {
      number: '02',
      name: 'OTL Apps',
      category: 'Human Resource Management',
      description:
        'Enterprise HRMS applications supporting employee management.',
      contributions: [
        'Dashboard development',
        'REST API integration',
        'Reusable Angular components'
      ],
      technologies: ['Angular', 'TypeScript', 'SCSS'],
      featured: true
    },
    {
      number: '03',
      name: 'ORBITA',
      category: 'Healthcare Technology',
      description: 'Healthcare conversational application.',
      contributions: [
        'Angular development',
        'Backend integration',
        'Interactive user interfaces'
      ],
      technologies: ['Angular', 'Node.js', 'REST APIs'],
      featured: false
    },
    {
      number: '04',
      name: 'DELL',
      category: 'E-Commerce',
      description: 'E-commerce frontend application development.',
      contributions: [
        'Frontend development',
        'Responsive layouts',
        'UI implementation'
      ],
      technologies: ['JavaScript', 'Frontend Development'],
      featured: false
    },
    {
      number: '05',
      name: 'CARESVISOR',
      category: 'Healthcare Application',
      description:
        'Healthcare application development using Angular.',
      contributions: [
        'Angular frontend development',
        'UI implementation',
        'Application testing'
      ],
      technologies: ['Angular', 'TypeScript', 'Unit Testing'],
      featured: false
    }
  ],

  photos: [
    {
      id: 1,
      imageUrl: '/images/moments/award-1.jpg',
      title: 'Professional Recognition',
      description: 'A memorable recognition from my professional journey.',
      alt: 'Professional recognition photograph'
    },
    {
      id: 2,
      imageUrl: '/images/moments/event-1.jpg',
      title: 'Team Collaboration',
      description: 'A moment from a professional team event.',
      alt: 'Professional team event'
    },
    {
      id: 3,
      imageUrl: '/images/moments/event-2.jpg',
      title: 'Learning & Growth',
      description: 'A memorable experience from a technical event.',
      alt: 'Professional technical event'
    }
  ]
};