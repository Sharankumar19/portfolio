import { ReactNode } from "react";

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  video?: string;
  techStack: string[];
  category: "frontend" | "backend" | "fullstack";
  features: string[];
  github: string;
  liveDemo: string;
  caseStudy?: string;
  year: number;
}

export interface Skill {
  name: string;
  icon: string;
  level: number;
  category: "frontend" | "backend" | "database" | "devops" | "tools";
  color: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate?: string;
  description: string;
  achievements: string[];
  technologies: string[];
  location: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  grade?: string;
  achievements?: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  position: string;
  company: string;
  image: string;
  content: string;
  rating: number;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  date: string;
  readTime: number;
  tags: string[];
  slug: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: ReactNode;
}

export interface NavItem {
  label: string;
  href: string;
  icon?: ReactNode;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  date: string;
  icon: string;
  link?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}
