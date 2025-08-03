import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { RouterLink } from '@angular/router';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  category: string;
  technologies: string[];
  liveUrl: string;
  githubUrl: string;
}

@Component({
  selector: 'app-portfolio',
  imports: [NgFor, RouterLink],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.css'
})
export class Portfolio {
  activeFilter = 'all';
  filteredProjects: Project[] = [];

  projects: Project[] = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A modern e-commerce platform built with Angular and Node.js',
      image: 'https://via.placeholder.com/400x300/667eea/ffffff?text=E-Commerce',
      category: 'web',
      technologies: ['Angular', 'Node.js', 'MongoDB', 'Stripe'],
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'A collaborative task management application for teams',
      image: 'https://via.placeholder.com/400x300/764ba2/ffffff?text=Task+App',
      category: 'mobile',
      technologies: ['React Native', 'Firebase', 'Redux'],
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      id: 3,
      title: 'Portfolio Website',
      description: 'A responsive portfolio website with modern design',
      image: 'https://via.placeholder.com/400x300/667eea/ffffff?text=Portfolio',
      category: 'design',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      id: 4,
      title: 'Weather Dashboard',
      description: 'Real-time weather dashboard with interactive charts',
      image: 'https://via.placeholder.com/400x300/764ba2/ffffff?text=Weather',
      category: 'web',
      technologies: ['Vue.js', 'Chart.js', 'OpenWeather API'],
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      id: 5,
      title: 'Fitness Tracker',
      description: 'Mobile app for tracking workouts and fitness goals',
      image: 'https://via.placeholder.com/400x300/667eea/ffffff?text=Fitness',
      category: 'mobile',
      technologies: ['Flutter', 'Dart', 'SQLite'],
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      id: 6,
      title: 'Design System',
      description: 'Comprehensive design system for web applications',
      image: 'https://via.placeholder.com/400x300/764ba2/ffffff?text=Design',
      category: 'design',
      technologies: ['Figma', 'Storybook', 'CSS'],
      liveUrl: '#',
      githubUrl: '#'
    }
  ];

  constructor() {
    this.filteredProjects = this.projects;
  }

  filterProjects(category: string) {
    this.activeFilter = category;
    if (category === 'all') {
      this.filteredProjects = this.projects;
    } else {
      this.filteredProjects = this.projects.filter(project => project.category === category);
    }
  }
}
