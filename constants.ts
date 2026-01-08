import { Github, Twitter, Linkedin, Mail, Code, Zap, Globe, Cpu, Layout, Terminal } from 'lucide-react';

export const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'About-me', href: '#about' },
  { name: 'Contact', href: '#contact' },
];

export const SOCIAL_LINKS = [
  { icon: Github, href: 'https://github.com/The-Chosen-One-O5', label: 'Github' },
  { icon: Twitter, href: '', label: 'Twitter' },
  { icon: Linkedin, href: '', label: 'Linkedin' },
];

export interface Project {
  title: string;
  description: string;
  tags: string[];
  link: string;
  image?: string;
  featured?: boolean;
}

export const PROJECTS: Project[] = [
  {
    title: "Ultra Focus Mode",
    description: "A productivity tool designed to help you maintain deep focus and eliminate distractions using AI-driven techniques.",
    tags: ["React", "AI", "Tailwind", "Productivity"],
    link: "https://ultrafocusmode.vercel.app/",
    featured: true,
    image: "https://picsum.photos/seed/ultra/600/400"
  },
  {
    title: "TecaNotes",
    description: "Smart note-taking application that organizes your thoughts. Simple, efficient, and built for developers.",
    tags: ["TypeScript", "Next.js", "Notes"],
    link: "https://tecanotes.vercel.app/",
    featured: true,
    image: "https://picsum.photos/seed/teca/600/400"
  },
  {
    title: "Sanskrit Chat",
    description: "An AI-powered chat interface dedicated to learning and conversing in Sanskrit. Bridging ancient language with modern tech.",
    tags: ["AI", "NLP", "Education", "Sanskrit"],
    link: "https://sanskrit-chat.vercel.app/",
    featured: true,
    image: "https://picsum.photos/seed/sanskrit/600/400"
  },
  {
    title: "Nelvly",
    description: "A modern web application focusing on seamless user experience and innovative design patterns.",
    tags: ["Frontend", "UX/UI", "Vercel"],
    link: "https://nelvly.vercel.app/",
    featured: false,
    image: "https://picsum.photos/seed/nelvly/600/400"
  },
  {
    title: "Lofi Fun",
    description: "Your go-to destination for relaxing lofi beats. Pause the noise and tune into the vibe.",
    tags: ["Music", "Audio API", "Chill"],
    link: "https://lofifun.vercel.app/",
    featured: false,
    image: "https://picsum.photos/seed/lofi/600/400"
  },
  {
    title: "Image Gen AI",
    description: "Generate stunning images from text prompts using advanced AI models wrapped in a clean UI.",
    tags: ["AI Generation", "React", "API Integration"],
    link: "https://shakthinathan-img-gen.vercel.app/",
    featured: true,
    image: "https://picsum.photos/seed/imggen/600/400"
  }
];

export const SKILLS = [
  {
    category: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "SQL"]
  },
  {
    category: "Frameworks",
    items: ["React", "Next.js", "Tailwind CSS", "Node.js"]
  },
  {
    category: "Tools",
    items: ["VS Code", "Git", "Figma", "Vercel"]
  },
  {
    category: "AI Engineering",
    items: ["Prompt Engineering", "LLM Integration", "RAG", "Model Tuning"]
  }
];

export const QUOTE = {
  text: "When I say 'don't think about elephants,' what are you thinking about? Elephants. The mind focuses on the subject, not the command.",
  author: "Arthur (Inception)"
};