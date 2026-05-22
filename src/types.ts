export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  link?: string;
  stars?: number;
  forks?: number;
  isLocal?: boolean;
}

export interface Skill {
  name: string;
  category: "Technical" | "Interpersonal" | "Cognitive";
  level: number; // 0 to 100
  info?: string;
}

export interface EducationItem {
  stage: string;
  institution: string;
  achievement: string;
  year: string;
  details: string[];
}

export interface Message {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
}
