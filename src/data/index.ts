import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiNodedotjs,
  SiNestjs,
  SiExpress,
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiPrisma,
  SiRedis,
  SiTailwindcss,
  SiFramer,
  SiThreedotjs,
  SiDocker,
  SiGithub,
  SiGoogleanalytics,
} from "react-icons/si";
import { TbSeo } from "react-icons/tb";
import { FaHtml5, FaCss3Alt, FaPython, FaAws } from "react-icons/fa";
import type { Project, Skill, Experience, Education, Testimonial, Service, BlogPost, Achievement } from "@/types";

export const projects: Project[] = [
{
  id: "1",
  title: "DesiKadai - Agriculture E-Commerce Platform",
  description:
    "A modern e-commerce platform for selling seeds, fertilizers, plant nutrients, gardening tools, and agricultural products across India.",
  longDescription:
    "Designed and developed a complete agriculture e-commerce platform for DesiKadai, enabling farmers and gardeners to purchase seeds, fertilizers, plant nutrition products, pesticides, and gardening tools online. The platform features secure online payments, product search and filtering, user authentication, order management, an admin dashboard for inventory and product management, responsive UI, and optimized performance for both desktop and mobile users.",
  image: "/projects/desikadai.webp",
  techStack: [
    "Next.js",
    "NestJS",
    "MySQL",
    "TypeScript",
    "Tailwind CSS",
    "JWT",
    "Cloudinary",
    "Razorpay"
  ],
  category: "fullstack",
  features: [
    "Product catalog with categories",
    "Advanced search & filters",
    "Shopping cart & wishlist",
    "Secure Razorpay payment integration",
    "User authentication & authorization",
    "Order tracking",
    "Admin dashboard",
    "Inventory management",
    "Cloudinary image uploads",
    "Responsive design",
    "SEO optimized",
    "Customer reviews & ratings"
  ],
  github: "Private",
  liveDemo: "https://desikadai.in",
  caseStudy: "/case-studies/desikadai",
  year: 2026,
},
 {
  id: "2",
  title: "San Lumiere - Premium Skincare E-Commerce",
  description:
    "A modern skincare e-commerce platform offering premium beauty and personal care products with a seamless online shopping experience.",
  longDescription:
    "Designed and developed the official e-commerce website for San Lumiere, a premium skincare brand. The platform enables customers to browse skincare collections, explore detailed product information, securely purchase products online, and manage their orders. Built with a responsive UI, fast page loading, SEO optimization, secure authentication, and a powerful admin dashboard for managing products, categories, inventory, and customer orders.",
  image: "/projects/sanlumiere.webp",
  techStack: [
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "NestJS",
    "MySQL",
    "JWT",
    "Cloudinary",
    "Razorpay"
  ],
  category: "fullstack",
  features: [
    "Premium skincare product catalog",
    "Category & collection management",
    "Advanced product search & filters",
    "Secure Razorpay payment gateway",
    "User authentication",
    "Shopping cart & wishlist",
    "Order management & tracking",
    "Admin dashboard",
    "Inventory management",
    "Responsive mobile-first design",
    "SEO optimized",
    "Fast page performance"
  ],
  github: "Private",
  liveDemo: "https://sanlumiere.in",
  year: 2026,
},
 {
  id: "6",
  title: "SAPC Physio - Physiotherapy Appointment Platform",
  description:
    "A modern physiotherapy website with online appointment booking, treatment information, and responsive landing pages.",
  longDescription:
    "Designed and developed the official website for SAPC Physio, providing patients with an intuitive platform to explore physiotherapy treatments and book appointments online. The website features a modern, SEO-friendly landing page, treatment and service pages, doctor information, contact forms, and a streamlined appointment booking system. Built with a responsive, mobile-first design to ensure an excellent user experience across all devices.",
  image: "/projects/sapcphysio.webp",
  techStack: [
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "React",
    "Framer Motion",
    "Cloudinary",
    "EmailJS",
    "Vercel"
  ],
  category: "frontend",
  features: [
    "Online appointment booking",
    "Modern responsive landing page",
    "Treatment & services pages",
    "Doctor profile section",
    "Contact & enquiry forms",
    "Google Maps integration",
    "SEO optimized",
    "Fast loading performance",
    "WhatsApp integration",
    "Mobile-first design"
  ],
  github: "Private",
  liveDemo: "https://sapcphysio.in",
  year: 2026,
}
];

export const skills: Skill[] = [
  { name: "React", icon: "react", level: 95, category: "frontend", color: "#61DAFB" },
  { name: "Next.js", icon: "nextjs", level: 92, category: "frontend", color: "#000000" },
  { name: "TypeScript", icon: "typescript", level: 90, category: "frontend", color: "#3178C6" },
  { name: "JavaScript", icon: "javascript", level: 95, category: "frontend", color: "#F7DF1E" },
  { name: "HTML5", icon: "html", level: 98, category: "frontend", color: "#E34F26" },
  { name: "CSS3", icon: "css", level: 95, category: "frontend", color: "#1572B6" },
  { name: "Tailwind CSS", icon: "tailwind", level: 93, category: "frontend", color: "#06B6D4" },
  { name: "Framer Motion", icon: "framer", level: 88, category: "frontend", color: "#FF0055" },
  { name: "Three.js", icon: "threejs", level: 75, category: "frontend", color: "#000000" },
  { name: "Node.js", icon: "nodejs", level: 90, category: "backend", color: "#339933" },
  { name: "NestJS", icon: "nestjs", level: 85, category: "backend", color: "#E0234E" },
  { name: "Express", icon: "express", level: 88, category: "backend", color: "#000000" },
  { name: "Python", icon: "python", level: 70, category: "backend", color: "#3776AB" },
  { name: "MySQL", icon: "mysql", level: 88, category: "database", color: "#4479A1" },
  { name: "PostgreSQL", icon: "postgresql", level: 85, category: "database", color: "#4169E1" },
  { name: "MongoDB", icon: "mongodb", level: 82, category: "database", color: "#47A248" },
  { name: "Prisma", icon: "prisma", level: 88, category: "database", color: "#2D3748" },
  { name: "Sequelize", icon: "sequelize", level: 80, category: "database", color: "#52B0E7" },
  { name: "Redis", icon: "redis", level: 75, category: "database", color: "#DC382D" },
  { name: "Docker", icon: "docker", level: 80, category: "devops", color: "#2496ED" },
  { name: "AWS", icon: "aws", level: 75, category: "devops", color: "#FF9900" },
  { name: "GitHub", icon: "github", level: 92, category: "tools", color: "#181717" },
  { name: "Google Analytics", icon: "analytics", level: 85, category: "tools", color: "#4285F4" },
  { name: "SEO", icon: "seo", level: 88, category: "tools", color: "#00C853" },
];

export const experiences: Experience[] = [
  {
    id: "1",
    company: "Promethean Software Solutions",
    position: "Software Developer",
    startDate: "2023",
    description: "Leading development of enterprise-grade web applications and mentoring junior developers.",
    achievements: [
      "Architected microservices platform serving 500K+ users",
      "Reduced deployment time by 60% using CI/CD pipelines",
      "Led team of 5 developers on core product features",
      "Implemented real-time features increasing user engagement by 40%",
    ],
    technologies: ["Next.js", "NestJS", "PostgreSQL", "Redis", "Docker", "AWS","Php","Laravel"],
    location: "Pondycherry, India",
  },
  {
    id: "2",
    company: "Ravenen Techonology",
    position: "Full Stack Developer",
    startDate: "2025-01",
    endDate: "till",
    description: "Built scalable web applications from scratch for multiple startup clients.",
    achievements: [
      "Developed 10+ production applications",
      "Implemented payment systems processing $1M+ monthly",
      "Created reusable component library saving 200+ dev hours",
      "Optimized database queries reducing load time by 70%",
    ],
       technologies: ["Next.js", "NestJS", "PostgreSQL", "Redis", "Docker", "AWS","Php","Laravel","Express", "react", "laravel"],
    location: "Remote",
  },
];

export const education: Education[] = [
  {
    id: "1",
    institution: "Alagappa University",
    degree: "MCA",
    field: "Computer Applications",
    startDate: "2021",
    endDate: "2023",
    grade: "8.5 CGPA",
    achievements: ["Dean's List", "Best Project Award", "Tech Club President"],
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "John Mitchell",
    position: "CTO",
    company: "Promethean Software Solutions",
    image: "https://images.pexels.com/photo:220453/person1",
    content: "Sharan is an exceptional developer who consistently delivers beyond expectations. His technical expertise and problem-solving abilities are truly remarkable.",
    rating: 5,
  },
  {
    id: "2",
    name: "Sarah",
    position: "Product Manager",
    company: "StartupHub Inc",
    image: "https://images.pexels.com/photo:774909/person2",
    content: "Working with Sharan was a pleasure. He understood our vision perfectly and delivered a product that exceeded our expectations. Highly recommended!",
    rating: 5,
  },
  {
    id: "3",
    name: "Arul",
    position: "Founder",
    company: "Sanlumiere",
    image: "https://images.pexels.com/photo:122227/person3",
    content: "Sharan's attention to detail and commitment to quality is outstanding. He built our entire platform from scratch and it's been running flawlessly.",
    rating: 5,
  },
  {
    id: "4",
    name: "Emily Davis",
    position: "Lead Designer",
    company: "DesignStudio",
    image: "https://images.pexels.com/photo:123929/person4",
    content: "The animations and interactions Sharan implemented brought our designs to life in ways we never imagined. His technical skills are matched only by his creativity.",
    rating: 5,
  },
  {
    id: "5",
    name: "David Park",
    position: "Engineering Manager",
    company: "FinanceFlow",
    image: "https://images.pexels.com/photo:1681010/person5",
    content: "Sharan delivered our fintech platform on time and on budget. His understanding of secure coding practices and financial systems impressed our entire team.",
    rating: 5,
  },
];

export const services: Service[] = [
  {
    id: "1",
    title: "Web Development",
    description: "Building modern, responsive web applications with cutting-edge technologies",
    icon: "code",
    features: ["React/Next.js apps", "Progressive Web Apps", "Single Page Applications", "Custom dashboards"],
  },
  {
    id: "2",
    title: "E-Commerce Solutions",
    description: "Complete e-commerce platforms with secure payments and inventory management",
    icon: "shopping",
    features: ["Stripe/PayPal integration", "Inventory systems", "Admin dashboards", "Order management"],
  },
  {
    id: "3",
    title: "API Development",
    description: "Scalable REST and GraphQL APIs with proper documentation and security",
    icon: "api",
    features: ["RESTful APIs", "GraphQL services", "API documentation", "Rate limiting & caching"],
  },
  {
    id: "4",
    title: "Performance Optimization",
    description: "Speed optimization for better user experience and SEO rankings",
    icon: "speed",
    features: ["Core Web Vitals", "Code splitting", "Image optimization", "Database optimization"],
  },
  {
    id: "5",
    title: "SEO & Analytics",
    description: "Search engine optimization and analytics integration for growth",
    icon: "seo",
    features: ["Technical SEO", "Google Analytics", "Search Console", "Performance tracking"],
  },
  {
    id: "6",
    title: "DevOps & Deployment",
    description: "CI/CD pipelines, containerization, and cloud deployment",
    icon: "devops",
    features: ["Docker containers", "AWS/GCP/Azure", "CI/CD pipelines", "Monitoring & alerts"],
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "Building Performant Next.js Applications",
    excerpt: "Learn the best practices for building lightning-fast Next.js applications.",
    content: "",
    coverImage: "https://images.pexels.com/photo:110469/blog1",
    date: "2024-03-15",
    readTime: 8,
    tags: ["Next.js", "Performance", "React"],
    slug: "performant-nextjs",
  },
  {
    id: "2",
    title: "Mastering Three.js for Web",
    excerpt: "Create stunning 3D web experiences with Three.js and React Three Fiber.",
    content: "",
    coverImage: "https://images.pexels.com/photo:71474/blog2",
    date: "2024-02-20",
    readTime: 12,
    tags: ["Three.js", "WebGL", "3D"],
    slug: "mastering-threejs",
  },
  {
    id: "3",
    title: "NestJS Best Practices",
    excerpt: "Production-ready patterns for building scalable NestJS applications.",
    content: "",
    coverImage: "https://images.pexels.com/photo:270348/blog3",
    date: "2024-01-10",
    readTime: 10,
    tags: ["NestJS", "Node.js", "Backend"],
    slug: "nestjs-best-practices",
  },
];

export const achievements: Achievement[] = [
  {
    id: "1",
    title: "AWS Certified Developer",
    description: "Professional certification for AWS cloud development",
    date: "2024-01",
    icon: "award",
    link: "https://aws.amazon.com/certification",
  },
  {
    id: "2",
    title: "Top 1% Stack Overflow",
    description: "Recognized as top contributor on Stack Overflow",
    date: "2023-12",
    icon: "trophy",
    link: "https://stackoverflow.com/users/sharan",
  },
  {
    id: "3",
    title: "Open Source Contributor",
    description: "50+ contributions to major open source projects",
    date: "2023-11",
    icon: "github",
    link: "https://github.com/sharan",
  },
  {
    id: "4",
    title: "Hackathon Winner",
    description: "First place at TechCrunch Disrupt Hackathon",
    date: "2023-08",
    icon: "medal",
  },
];

export const socialLinks = [
  { name: "GitHub", url: "https://github.com/Sharankumar19" },
  { name: "LinkedIn", url: "www.linkedin.com/in/sharan-kumar-3295b9211" },
  { name: "Twitter", url: "https://twitter.com/sharan" },
  { name: "Instagram", url: "https://instagram.com/sharan" },
  { name: "WhatsApp", url: "https://wa.me/919876543210" },
];

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];
