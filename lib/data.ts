import { Code, Layout, Smartphone, Globe, Shield, Zap } from "lucide-react";

export const NAV_LINKS = [
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Estimator", href: "/estimator" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
];

export const SERVICES = [
    {
        title: "Custom Software Development",
        slug: "custom-software-development",
        description: "Tailored solutions built to address your unique business challenges and goals.",
        longDescription: "We build robust, scalable, and secure software solutions tailored to your specific business needs. From requirement analysis to deployment and maintenance, our team ensures a seamless development process.",
        features: ["Requirement Analysis", "Custom Architecture", "Scalable Codebase", "Ongoing Support"],
        icon: Code,
    },
    {
        title: "Web Application Design",
        slug: "web-application-design",
        description: "Stunning, responsive, and user-centric web designs that captivate your audience.",
        longDescription: "Our web design services focus on creating intuitive and visually appealing interfaces. We combine aesthetics with functionality to deliver exceptional user experiences.",
        features: ["UI/UX Design", "Responsive Layouts", "Interactive Elements", "Accessibility Compliance"],
        icon: Layout,
    },
    {
        title: "Mobile App Development",
        slug: "mobile-app-development",
        description: "Native and cross-platform mobile applications for iOS and Android.",
        longDescription: "Reach your customers on the go with our high-performance mobile applications. We specialize in both native and cross-platform development using React Native and Flutter.",
        features: ["iOS & Android", "Cross-Platform", "App Store Optimization", "Performance Tuning"],
        icon: Smartphone,
    },
    {
        title: "Digital Transformation",
        slug: "digital-transformation",
        description: "Modernize your legacy systems and embrace the future of digital technology.",
        longDescription: "Transform your business operations with our digital transformation services. We help you migrate to the cloud, automate processes, and leverage data analytics.",
        features: ["Cloud Migration", "Process Automation", "Data Analytics", "Legacy Modernization"],
        icon: Globe,
    },
    {
        title: "Cybersecurity Solutions",
        slug: "cybersecurity-solutions",
        description: "Protect your digital assets with our robust security audits and implementations.",
        longDescription: "Security is paramount in today's digital landscape. Our cybersecurity experts conduct thorough audits and implement robust security measures to protect your data.",
        features: ["Security Audits", "Penetration Testing", "Compliance Management", "Threat Detection"],
        icon: Shield,
    },
    {
        title: "Performance Optimization",
        slug: "performance-optimization",
        description: "Speed up your existing applications to improve user retention and SEO.",
        longDescription: "Slow applications drive users away. We optimize your software for maximum speed and efficiency, improving user satisfaction and search engine rankings.",
        features: ["Code Optimization", "Database Tuning", "Load Balancing", "Caching Strategies"],
        icon: Zap,
    },
];

export const PORTFOLIO = [
    {
        title: "Prime Lane Motors",
        slug: "prime-lane-motors",
        category: "Web App",
        description: "Premium pre-owned car dealership platform.",
        longDescription: "A modern, high-performance website for Prime Lane Motors, featuring an inventory management system, financing calculators, and a seamless user experience for car buyers in British Columbia.",
        image: "/images/prime-lane.png",
        tags: ["Next.js", "Tailwind", "PostgreSQL"],
        client: "Prime Lane Motors Group",
        year: "2024",
    },
    {
        title: "AKFinTax Advisors",
        slug: "akfintax-advisors",
        category: "Web App",
        description: "Centralized client data management and reporting dashboard.",
        longDescription: "A comprehensive internal web application for AKFinTax Advisors that centralizes client data management and enables efficient reporting for services such as sales tax, business tax, payroll, and ownerships.",
        image: "/images/akfintax.png",
        tags: ["React", "Typescript", "Secure Dashboard"],
        client: "AKFinTax Advisors",
        year: "2024",
    },
    {
        title: "FinTech Dashboard",
        slug: "fintech-dashboard",
        category: "Web App",
        description: "A comprehensive financial analytics platform for a leading bank.",
        longDescription: "This project involved creating a real-time financial dashboard for a major banking institution. The platform processes millions of transactions daily and provides actionable insights through interactive visualizations.",
        image: "/images/portfolio-fintech.png",
        tags: ["React", "TypeScript", "D3.js"],
        client: "Global Bank Corp",
        year: "2024",
    },
    {
        title: "E-commerce Giant",
        slug: "ecommerce-giant",
        category: "E-commerce",
        description: "Scalable e-commerce solution handling millions of transactions.",
        longDescription: "We re-engineered the core e-commerce platform for a retail giant, resulting in a 40% increase in page load speed and a 25% boost in conversion rates.",
        image: "/images/portfolio-ecommerce.png",
        tags: ["Next.js", "Shopify", "Tailwind"],
        client: "RetailKing",
        year: "2023",
    },
    {
        title: "HealthCare App",
        slug: "healthcare-app",
        category: "Mobile App",
        description: "Patient management system compliant with HIPAA regulations.",
        longDescription: "A secure and compliant patient management system that streamlines appointment scheduling, medical records, and doctor-patient communication.",
        image: "/images/portfolio-healthcare.png",
        tags: ["React Native", "Node.js", "PostgreSQL"],
        client: "MediCare Plus",
        year: "2024",
    },
    {
        title: "Crypto Exchange",
        slug: "crypto-exchange",
        category: "Web App",
        description: "Secure and fast cryptocurrency exchange platform.",
        longDescription: "Built a high-frequency trading platform for crypto assets with bank-grade security and sub-millisecond latency.",
        image: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?auto=format&fit=crop&w=800&q=80",
        tags: ["Next.js", "Rust", "WebSockets"],
        client: "CoinFlow",
        year: "2024",
    },
    {
        title: "Smart Home Hub",
        slug: "smart-home-hub",
        category: "Mobile App",
        description: "IoT control center for modern smart homes.",
        longDescription: "A unified mobile interface to control lights, locks, thermostats, and cameras from multiple vendors.",
        image: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?auto=format&fit=crop&w=800&q=80",
        tags: ["Flutter", "IoT", "Firebase"],
        client: "SmartLiving",
        year: "2023",
    },
];

export const TESTIMONIALS = [
    {
        name: "Sarah Johnson",
        role: "CTO, TechCorp",
        content: "EXPINSOFT transformed our digital presence. Their attention to detail and technical expertise are unmatched.",
    },
    {
        name: "Michael Chen",
        role: "Founder, StartUp Inc.",
        content: "Working with EXPINSOFT was a game-changer. They delivered our MVP ahead of schedule and it looks fantastic.",
    },
    {
        name: "Emily Davis",
        role: "Director of Marketing, GlobalBrands",
        content: "The team at EXPINSOFT understands modern design. Our new website has significantly increased our conversion rates.",
    },
];

export const FAQ = [
    {
        question: "What is your typical project timeline?",
        answer: "Timelines vary based on complexity, but most projects are completed within 4-12 weeks.",
    },
    {
        question: "Do you offer post-launch support?",
        answer: "Yes, we offer comprehensive maintenance and support packages to ensure your software remains up-to-date.",
    },
];
