import {
  Code,
  Smartphone,
  Globe,
  Database,
  Cloud,
  Layout,
  ShoppingCart,
  ShieldCheck,
  TrendingUp,
  Settings,
  Server,
  LineChart,
  Users,
  Award,
  Clock,
  HeartHandshake
} from "lucide-react";

export const siteData = {
  hero: {
    heading: "Innovating Your Digital Future",
    subheading: "We build modern websites, enterprise software, mobile applications, cloud solutions, and digital products that help startups and businesses grow faster.",
    description: "Syntrixa IT Solutions is a technology-driven software development company delivering innovative, scalable, and reliable digital solutions. From startups to enterprises, we transform your ideas into high-performance software products.",
  },
  about: {
    whoWeAre: "Syntrixa IT Solutions is a software development company based in Kolhapur, Maharashtra, India. We specialize in designing and developing modern web applications, mobile apps, enterprise software, ERP systems, CRM solutions, e-commerce platforms, and cloud-based applications.\n\nOur team focuses on innovation, quality, security, and customer satisfaction by delivering customized solutions using the latest technologies.\n\nWe believe technology should simplify businesses, improve productivity, and create better customer experiences.",
    mission: "To deliver innovative, secure, and scalable software solutions that empower businesses through technology.",
    vision: "To become one of India's most trusted IT companies by providing world-class software solutions with exceptional customer service.",
    coreValues: [
      "Innovation", "Integrity", "Quality", "Customer Success", 
      "Transparency", "Teamwork", "Continuous Learning", "Excellence"
    ],
    stats: [
      { label: "Happy Clients", value: "5+", icon: Users },
      { label: "Projects Delivered", value: "5+", icon: Award },
      { label: "Client Satisfaction", value: "98%", icon: HeartHandshake },
      { label: "Technical Support", value: "24×7", icon: Clock },
      { label: "Technologies", value: "15+", icon: Code },
    ]
  },
  services: [
    {
      title: "Website Development",
      description: "We build responsive, fast, SEO-friendly websites designed to help businesses establish a strong online presence.",
      icon: Globe,
      features: ["Business Website", "Corporate Website", "Portfolio Website", "Landing Page", "Educational Website", "Hospital Website"]
    },
    {
      title: "Web Application Development",
      description: "Custom business applications tailored to automate business operations.",
      icon: Layout,
      features: ["ERP Software", "CRM Software", "HRMS", "Inventory Management", "Billing Software", "SaaS Applications"]
    },
    {
      title: "Mobile App Development",
      description: "Modern Android and iOS applications with excellent user experience.",
      icon: Smartphone,
      features: ["Android Apps", "iOS Apps", "Flutter Apps", "React Native Apps", "Business Apps", "Ecommerce Apps"]
    },
    {
      title: "UI/UX Design",
      description: "Beautiful and user-friendly interface designs.",
      icon: Layout,
      features: ["Website UI", "Mobile UI", "Dashboard Design", "Landing Page Design", "Wireframes", "Figma Design"]
    },
    {
      title: "E-Commerce Development",
      description: "Complete online shopping solutions.",
      icon: ShoppingCart,
      features: ["Product Management", "Shopping Cart", "Payment Gateway", "Order Tracking", "Inventory Management"]
    },
    {
      title: "ERP & CRM Development",
      description: "Complete ERP and CRM Solutions for diverse industries.",
      icon: Database,
      features: ["HR & Payroll", "Sales & Purchase", "Finance & Reports", "Lead Management", "Customer Management"]
    },
    {
      title: "API Development & Integration",
      description: "Robust APIs and third-party integrations.",
      icon: Server,
      features: ["REST API", "Spring Boot API", ".NET API", "Payment Gateway", "Google Maps API", "Firebase"]
    }
  ],
  technologies: {
    frontend: ["HTML5", "CSS3", "Bootstrap", "Tailwind CSS", "JavaScript", "TypeScript", "React JS", "Angular", "Next.js"],
    backend: ["Java", "Spring Boot", ".NET Core", "Node.js", "Express.js", "Python Django"],
    mobile: ["Flutter", "React Native", "Android", "Kotlin"],
    database: ["MySQL", "PostgreSQL", "MongoDB", "SQL Server", "Firebase"],
    cloud: ["AWS", "Azure", "Docker", "Kubernetes", "Jenkins", "GitHub Actions", "Git", "Linux"]
  },
  process: [
    { title: "Requirement Gathering", description: "Understand business requirements and project goals.", icon: Users },
    { title: "Planning", description: "Prepare project roadmap and timeline.", icon: LineChart },
    { title: "UI/UX Design", description: "Create wireframes and attractive user interfaces.", icon: Layout },
    { title: "Development", description: "Develop frontend and backend applications.", icon: Code },
    { title: "Testing", description: "Perform manual and automated testing.", icon: ShieldCheck },
    { title: "Deployment", description: "Deploy application to cloud or production server.", icon: Cloud },
    { title: "Maintenance", description: "Continuous support, updates, and improvements.", icon: Settings }
  ],
  industries: [
    "Healthcare", "Education", "Banking", "Finance", "Retail", "Manufacturing", 
    "Logistics", "Construction", "Interior Design", "Hospitality", "Real Estate", 
    "Agriculture", "Travel", "E-Commerce", "Insurance"
  ],
  whyChooseUs: [
    "Experienced Development Team", "Latest Technologies", "Affordable Pricing", 
    "High Performance Applications", "Secure Coding Standards", "Responsive Design", 
    "SEO Friendly Development", "Agile Development Process", "Dedicated Project Manager", 
    "On-Time Delivery", "Lifetime Technical Guidance", "24×7 Support"
  ],
  projects: [
    { title: "Corporate Website", description: "Modern business website with responsive design and SEO optimization.", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop" },
    { title: "Interior Design Website", description: "Luxury portfolio website for architects and interior designers.", image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop" },
    { title: "School ERP", description: "Student management, attendance, fees, timetable, examination.", image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=2070&auto=format&fit=crop" },
    { title: "Hospital Management System", description: "Appointments, doctors, billing, pharmacy, patient records.", image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop" },
    { title: "E-Commerce Platform", description: "Shopping website with payment gateway integration.", image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1974&auto=format&fit=crop" },
    { title: "CRM Software", description: "Lead management, customer relationship management and sales dashboard.", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" }
  ],
  testimonials: [
    { name: "Rahul Patil", text: "Excellent service with professional communication. Highly recommended.", rating: 5 },
    { name: "Sneha Kulkarni", text: "Our website was delivered on time with amazing quality.", rating: 5 },
    { name: "Amit Deshmukh", text: "Very supportive team. They understand client requirements perfectly.", rating: 5 }
  ],
  pricing: [
    {
      plan: "Starter",
      price: "₹15,999",
      features: ["5 Pages Website", "Mobile Responsive", "Contact Form", "SEO Friendly", "WhatsApp Integration", "Free SSL"]
    },
    {
      plan: "Professional",
      price: "₹49,999",
      features: ["Dynamic Website", "Admin Panel", "Database", "API Integration", "Dashboard", "SEO Optimization"]
    },
    {
      plan: "Enterprise",
      price: "Custom Pricing",
      features: ["ERP Development", "CRM", "Mobile App", "Cloud Deployment", "Dedicated Team", "Premium Support"]
    }
  ],
  faq: [
    { q: "How long does website development take?", a: "Usually between 1–4 weeks depending on the project." },
    { q: "Do you provide website maintenance?", a: "Yes, we provide monthly and yearly maintenance packages." },
    { q: "Can you redesign my existing website?", a: "Yes, we redesign websites with modern UI and improved performance." },
    { q: "Do you provide hosting and domain?", a: "Yes, we provide domain registration, hosting, SSL, and email setup." },
    { q: "Will my website be mobile responsive?", a: "Yes. Every website we develop is fully responsive across all devices." },
    { q: "Do you provide source code?", a: "Yes. After project completion, source code is provided as per the agreement." }
  ],
  contact: {
    office: "Kolhapur, Maharashtra, India",
    phone: "+91 83291 07229",
    email: "syntrixa.solutions@gmail.com",
    workingHours: "Monday – Saturday\n9:30 AM – 7:00 PM"
  }
};
