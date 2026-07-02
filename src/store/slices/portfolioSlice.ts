import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface Project {
  id: number
  title: string
  description: string
  technologies: string[]
  imageUrl?: string
  githubUrl?: string
  liveUrl?: string
}

export interface Skill {
  name: string
  level: number
  category: string
}

export interface PortfolioState {
  projects: Project[]
  skills: Skill[]
  activeSection: string
}

const initialState: PortfolioState = {
  projects: [
    {
      id: 1,
      title: 'Didik Lakar - AR Educational App',
      description: 'An educational Android mobile application for special education students to learn letters and objects using Augmented Reality technology',
      technologies: ['Android Studio', 'Unity', 'AR', 'C#', 'Java'],
      githubUrl: 'https://github.com/SlaterZ0',
    },
    {
      id: 2,
      title: 'E-Resq - Emergency System',
      description: 'A university-centric emergency system platform for students to get help during emergencies. Led testing and quality assurance as Test Manager',
      technologies: ['React', 'Node.js', 'MySQL', 'Firebase'],
      githubUrl: 'https://github.com/SlaterZ0',
    },
    {
      id: 3,
      title: 'UKM Project - Trading Card Inventory System',
      description: 'A web application serving as an inventory management system for a trading card store with interactive UI for managing products',
      technologies: ['PHP', 'MySQL', 'HTML', 'JavaScript', 'XAMPP'],
      githubUrl: 'https://github.com/SlaterZ0/UKM_Project',
    },
    {
      id: 4,
      title: 'Task Management App (Deloitte Internship)',
      description: 'Built during internship - a task management app with drag-and-drop features, customizable boards, and automated CI/CD pipelines',
      technologies: ['React', 'TypeScript', 'Docker', 'CI/CD', 'Apache Kafka'],
    },
  ],
  skills: [
    // Frontend
    { name: 'JavaScript (ReactJS)', level: 85, category: 'Frontend' },
    { name: 'TypeScript (ReactTS)', level: 80, category: 'Frontend' },
    { name: 'HTML/CSS', level: 90, category: 'Frontend' },
    { name: 'React', level: 85, category: 'Frontend' },
    { name: 'Redux', level: 80, category: 'Frontend' },

    // Backend & Databases
    { name: 'Node.js', level: 80, category: 'Backend & Databases' },
    { name: 'Java (Spring Boot)', level: 80, category: 'Backend & Databases' },
    { name: 'PHP', level: 75, category: 'Backend & Databases' },
    { name: 'MySQL', level: 80, category: 'Backend & Databases' },
    { name: 'Firebase (Cloud Firestore)', level: 75, category: 'Backend & Databases' },
    { name: 'Apache Kafka', level: 70, category: 'Backend & Databases' },
    { name: 'C#', level: 75, category: 'Backend & Databases' },

    // DevOps & Tools
    { name: 'Docker', level: 75, category: 'DevOps & Tools' },
    { name: 'GitHub Actions', level: 75, category: 'DevOps & Tools' },
    { name: 'Git', level: 85, category: 'DevOps & Tools' },
    { name: 'VS Code', level: 90, category: 'DevOps & Tools' },
    { name: 'Android Studio', level: 80, category: 'DevOps & Tools' },
    { name: 'XAMPP', level: 70, category: 'DevOps & Tools' },
    { name: 'VB.Net', level: 60, category: 'DevOps & Tools' },
    { name: 'Linux', level: 70, category: 'DevOps & Tools' },

    // Design & Creative
    { name: 'Figma', level: 80, category: 'Design & Creative' },
    { name: 'Canva', level: 85, category: 'Design & Creative' },
    { name: 'Adobe Premiere Pro', level: 75, category: 'Design & Creative' },
    { name: 'DaVinci Resolve', level: 70, category: 'Design & Creative' },
    { name: 'Unity', level: 75, category: 'Design & Creative' },
    { name: 'Autodesk 3ds Max', level: 70, category: 'Design & Creative' },
    { name: 'Microsoft Office Suite', level: 85, category: 'Design & Creative' },
  ],
  activeSection: 'home',
}

export const portfolioSlice = createSlice({
  name: 'portfolio',
  initialState,
  reducers: {
    setActiveSection: (state, action: PayloadAction<string>) => {
      state.activeSection = action.payload
    },
    addProject: (state, action: PayloadAction<Project>) => {
      state.projects.push(action.payload)
    },
    updateProject: (state, action: PayloadAction<Project>) => {
      const index = state.projects.findIndex(p => p.id === action.payload.id)
      if (index !== -1) {
        state.projects[index] = action.payload
      }
    },
    deleteProject: (state, action: PayloadAction<number>) => {
      state.projects = state.projects.filter(p => p.id !== action.payload)
    },
  },
})

export const { setActiveSection, addProject, updateProject, deleteProject } = portfolioSlice.actions
export default portfolioSlice.reducer

