export const EMAIL = "simonsherpali2024@gmail.com";

export const SOCIALS = [
  { label: "GitHub", href: "https://github.com/simonsherpalisimonsherpali" },
  { label: "Instagram", href: "https://www.instagram.com/iamsimooo/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/simon-sherpali-541876365/" },
];

export const NAV = [
  { id: "top", label: "Home" },
  { id: "about", label: "About" },
  { id: "achievements", label: "Achievements" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "log", label: "Learning Log" },
  { id: "contact", label: "Contact" },
];

export const MARQUEE = [
  "C PROGRAMMING",
  "DIGITAL LOGIC",
  "DISCRETE MATHEMATICS",
  "INTRODUCTION TO IT",
  "PROBLEM SOLVING",
  "GIT & GITHUB",
  "POINTERS",
  "BOOLEAN ALGEBRA",
  "CURIOSITY",
];

export const STATS = [
  { num: "01", label: "Year of study" },
  { num: "04", label: "Courses so far" },
  { num: "06", label: "Notes published" },
  { num: "∞", label: "Questions asked" },
];

export const COURSES = [
  {
    name: "C Programming",
    desc: "Variables, control flow, functions, arrays and — slowly, then suddenly — pointers. The language that taught me how memory really works.",
    tags: ["Sem 01", "Programming"],
  },
  {
    name: "Digital Logic",
    desc: "Number systems, Boolean algebra, gates and Karnaugh maps — how a few simple switches become a computer.",
    tags: ["Sem 01", "Hardware"],
  },
  {
    name: "Discrete Mathematics",
    desc: "Sets, relations, logic and proof techniques — the quiet foundation underneath algorithms and data structures.",
    tags: ["Sem 02", "Mathematics"],
  },
  {
    name: "Introduction to IT",
    desc: "How computers, networks and operating systems fit together — the big map before the detailed territory.",
    tags: ["Sem 01", "Fundamentals"],
  },
];

export const LOGS = [
  {
    date: "14 Feb 2026",
    read: "6 min read",
    title: "Pointers in C: finally seeing the address",
    excerpt: "For weeks a pointer was just a star I typed. Then I drew memory on paper — and it clicked.",
    tag: "C Programming",
  },
  {
    date: "02 Feb 2026",
    read: "5 min read",
    title: "Boolean algebra & logic gates",
    excerpt: "Why every “if” in my code secretly starts as a tiny circuit made of AND, OR and NOT.",
    tag: "Digital Logic",
  },
  {
    date: "20 Jan 2026",
    read: "4 min read",
    title: "Why proofs feel like puzzles",
    excerpt: "My first week of discrete math, and what induction taught me about trusting small steps.",
    tag: "Discrete Math",
  },
  {
    date: "10 Jan 2026",
    read: "3 min read",
    title: "Memory management in C",
    excerpt: "Understanding malloc, free, and the stack — why segmentation faults happen.",
    tag: "C Programming",
  },
  {
    date: "05 Jan 2026",
    read: "4 min read",
    title: "Logic gate simplification",
    excerpt: "Using Karnaugh maps to minimize Boolean expressions.",
    tag: "Digital Logic",
  },
  {
    date: "25 Dec 2025",
    read: "5 min read",
    title: "First C program",
    excerpt: "Hello world and the journey from writing code to running it.",
    tag: "C Programming",
  },
];

export const SKILLS = [
  {
    title: "Programming Languages",
    level: "Foundational",
    items: [
      { name: "C", level: "Beginner" },
      { name: "JavaScript", level: "Beginner" },
      { name: "Python", level: "Learning" },
    ],
  },
  {
    title: "Tools & Technologies",
    level: "Current",
    items: [
      { name: "Git", level: "Beginner" },
      { name: "HTML5", level: "Beginner" },
      { name: "CSS3", level: "Beginner" },
    ],
  },
  {
    title: "Mathematics",
    level: "Core",
    items: [
      { name: "Discrete Math", level: "Beginner" },
      { name: "Linear Algebra", level: "Beginner" },
      { name: "Calculus", level: "Beginner" },
    ],
  },
];

export const PROJECTS = [
  {
    num: "01",
    status: "Completed",
    label: "Semester 01",
    glyph: "{ C }",
    mono: true,
    title: "C Console Library System",
    desc: "A menu-driven program to add, search and issue books — my first real use of structs, arrays and file handling in C.",
    tags: ["C", "File I/O", "Structs"],
  },
  {
    num: "02",
    status: "Prototype",
    label: "Digital Logic",
    glyph: "A&B=1",
    mono: true,
    title: "Logic Gate Truth Table Generator",
    desc: "Type a Boolean expression and watch the truth table appear. Built to make sense of AND, OR, NOT and everything in between.",
    tags: ["JavaScript", "Boolean Algebra"],
  },
  {
    num: "03",
    status: "Live",
    label: "Personal",
    glyph: "Aa",
    mono: false,
    title: "Personal Editorial Portfolio",
    desc: "This very website — a hand-coded, single-page portfolio built with React, TypeScript and CSS.",
    tags: ["React", "TypeScript", "CSS"],
  },
];

// EDIT: replace these with your real certificates and achievements.
// "link" is optional: put a web address to show a "View" link, or leave it as "".
export const ACHIEVEMENTS = [
  {
    kind: "Certificate",
    title: "certificate name",
    issuer: "Issuer or platform",
    year: "20XX",
    link: "",
  },
  {
    kind: "Achievement",
    title: "achievement",
    issuer: "Where or what for",
    year: "20XX",
    link: "",
  },
  {
    kind: "Certificate",
    title: "Another certificate",
    issuer: "Issuer or platform",
    year: "20XX",
    link: "",
  },
];

// EDIT: your education milestones, newest first.
export const MILESTONES = [
  {
    year: "2026",
    title: "BSc. CSIT — Year 01",
    place: "Dang, Nepal",
    desc: "Started my Bachelor of Science in Computer Science and Information Technology.",
  },
  {
    year: "2026",
    title: "High School",
    place: "Shiddhartha Academy, Dang, Nepal",
    desc: "Completed my high school education with a focus on science and mathematics.",
  },
  {
    year: "2024",
    title: "Secondary School",
    place: "Star English Boarding Secondary School, Dang, Nepal",
    desc: "Completed my secondary school education, laying the foundation for my future studies in computer science.",
  },
];
export const INTERESTS: { name: string; desc?: string }[] = [
  { name: "Photography"},
  { name: "Music" },
];