import { FaJava, FaPython } from 'react-icons/fa';

export const navLinks = [
  { label: 'Hero', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export const skills = [
  { name: 'Java', Icon: FaJava },
  { name: 'Python', Icon: FaPython },
];

export const tools = ['VS Code', 'Eclipse'];

export const projects = [
  {
    title: 'AI Auto Resume Builder',
    description:
      'An AI-powered application that generates professional resumes using NLP techniques and structured formatting.',
    features: [
      'AI-based content generation',
      'Smart formatting',
      'User-friendly input system',
    ],
    image:
      'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1400&q=80',
    featured: true,
  },
  {
    title: 'Smart AI Time Table Generator (NEP 2020)',
    description:
      'An AI-based scheduling system that generates conflict-free timetables while optimizing faculty allocation and workload distribution.',
    image:
      'https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&w=1400&q=80',
  },
];

export const hero = {
  intro:
    'I build practical AI-driven and software solutions with a focus on clean implementation, problem solving, and real-world usability.',
  photo: '/profile-kishore.png',
};

export const aboutIntro =
  'I am an AI & Data Science developer focused on building intelligent, real-world products using machine learning, NLP, and robust software engineering practices. I enjoy translating complex problems into clean, scalable, and user-focused solutions.';

export const aboutItems = [
  {
    title: 'Java and Python foundation',
    text: 'Strong hands-on learning path in Java and Python for problem solving, logic building, and clean code practices.',
    image:
      'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Real-world application mindset',
    text: 'Focused on building practical solutions that can be used in academic and real scheduling scenarios with measurable impact.',
    image:
      'https://images.unsplash.com/photo-1518773553398-650c184e0bb3?auto=format&fit=crop&w=1200&q=80',
  },
];

export const education = [
  {
    title: 'B.Tech AI & Data Science',
    subtitle: 'Muthayammal Engineering College',
    detail: '2023-2027 • CGPA: 7.52',
  },
  {
    title: 'HSC',
    subtitle: 'Higher Secondary',
    detail: '75%',
  },
  {
    title: 'SSLC',
    subtitle: 'Secondary School',
    detail: '100%',
  },
];

export const achievements = [
  {
    title: 'Paper Presentation - Smart AI Time Table Generator',
    detail: 'Won 1st Prize',
  },
];

export const contact = {
  phone: '7305531188',
  email: 'rkishore40815@gmail.com',
  linkedin: 'kishore-r',
  github: '#',
};
