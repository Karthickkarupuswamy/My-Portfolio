export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  tools: string[];
  image: string;
  github?: string;
  live?: string;
}

export interface Certificate {
  id: number;
  name: string;
  issuer: string;
  description: string;
  color: string;
}

export interface ExperienceItem {
  id: number;
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface EducationItem {
  id: number;
  degree: string;
  institution: string;
  period: string;
  grade?: string;
}

export interface TechItem {
  id: string;
  name: string;
  icon: string;
  category: string;
  description: string;
}

export interface TechCategory {
  id: string;
  label: string;
  technologies: TechItem[];
}
