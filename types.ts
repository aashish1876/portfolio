
export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  image: string;
  tags: string[];
  link?: string;
}

export interface Skill {
  name: string;
  category: 'Cybersecurity' | 'Web Development' | 'Tools';
  level: number;
}

export interface Achievement {
  title: string;
  issuer: string;
  date: string;
  icon?: string;
}
