import { Code, Layout, Smartphone, Globe, Shield, Zap, Search, PenTool, Database, Rocket } from "lucide-react";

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
        process: [
            { title: "Discovery", description: "We dive deep into your business logic to understand your core needs.", icon: Search },
            { title: "Architecture", description: "Designing a scalable blueprint that grows with your business.", icon: Database },
            { title: "Development", description: "Agile sprints efficiently turning requirements into code.", icon: Code },
            { title: "Deployment", description: "Zero-downtime CI/CD pipelines to get you live.", icon: Rocket },
        ]
    },
    {
        title: "Web Application Design",
        slug: "web-application-design",
        description: "Stunning, responsive, and user-centric web designs that captivate your audience.",
        longDescription: "Our web design services focus on creating intuitive and visually appealing interfaces. We combine aesthetics with functionality to deliver exceptional user experiences.",
        features: ["UI/UX Design", "Responsive Layouts", "Interactive Elements", "Accessibility Compliance"],
        icon: Layout,
        process: [
            { title: "User Research", description: "Understanding the personas that will use your platform.", icon: Search },
            { title: "Wireframing", description: "Low-fidelity layouts to validate flow and structure.", icon: PenTool },
            { title: "Visual Design", description: "Applying high-fidelity UI kits and brand systems.", icon: Layout },
            { title: "Prototyping", description: "Interactive mockups to test usability before coding.", icon: Smartphone },
        ]
    },
    {
        title: "Mobile App Development",
        slug: "mobile-app-development",
        description: "Native and cross-platform mobile applications for iOS and Android.",
        longDescription: "Reach your customers on the go with our high-performance mobile applications. We specialize in both native and cross-platform development using React Native and Flutter.",
        features: ["iOS & Android", "Cross-Platform", "App Store Optimization", "Performance Tuning"],
        icon: Smartphone,
        process: [
            { title: "Strategy", description: "Defining the mobile opportunity and competitive landscape.", icon: Search },
            { title: "Native Dev", description: "Building performant apps using Swift, Kotlin, or React Native.", icon: Code },
            { title: "Testing", description: "Rigorous device farm testing for maximum compatibility.", icon: Shield },
            { title: "Launch", description: "Navigating the App Store and Play Store submission process.", icon: Rocket },
        ]
    },
    {
        title: "Digital Transformation",
        slug: "digital-transformation",
        description: "Modernize your legacy systems and embrace the future of digital technology.",
        longDescription: "Transform your business operations with our digital transformation services. We help you migrate to the cloud, automate processes, and leverage data analytics.",
        features: ["Cloud Migration", "Process Automation", "Data Analytics", "Legacy Modernization"],
        icon: Globe,
        process: [
            { title: "Audit", description: "Analyzing legacy infrastructure for bottlenecks.", icon: Search },
            { title: "Roadmap", description: "Creating a phased modernization strategy.", icon: PenTool },
            { title: "Migration", description: "Moving data and services to the cloud securely.", icon: Database },
            { title: "Optimization", description: "Refining processes for the new digital ecosystem.", icon: Zap },
        ]
    },
    {
        title: "Cybersecurity Solutions",
        slug: "cybersecurity-solutions",
        description: "Protect your digital assets with our robust security audits and implementations.",
        longDescription: "Security is paramount in today's digital landscape. Our cybersecurity experts conduct thorough audits and implement robust security measures to protect your data.",
        features: ["Security Audits", "Penetration Testing", "Compliance Management", "Threat Detection"],
        icon: Shield,
        process: [
            { title: "Vulnerability Scan", description: "Identifying weak points in your current defense.", icon: Search },
            { title: "Hardening", description: "Patching servers and updating dependencies.", icon: Shield },
            { title: "Monitoring", description: "Setting up 24/7 intrusion detection systems.", icon: Zap },
            { title: "Compliance", description: "Ensuring you meet GDPR, HIPAA, or SOC2 standards.", icon: CheckCircle2 }, // Fix: CheckCircle2 needs import or use Shield
        ]
    },
    {
        title: "Performance Optimization",
        slug: "performance-optimization",
        description: "Speed up your existing applications to improve user retention and SEO.",
        longDescription: "Slow applications drive users away. We optimize your software for maximum speed and efficiency, improving user satisfaction and search engine rankings.",
        features: ["Code Optimization", "Database Tuning", "Load Balancing", "Caching Strategies"],
        icon: Zap,
        process: [
            { title: "Benchmarking", description: "Establishing baseline metrics (LCP, FID, CLS).", icon: Search },
            { title: "Refactoring", description: "Cleaning up code and optimizing algorithms.", icon: Code },
            { title: "Caching", description: " implementing Redis or CDN strategies.", icon: Database },
            { title: "Monitoring", description: "Continuous performance tracking to prevent regression.", icon: Zap },
        ]
    },
];

export const PORTFOLIO = [
    {
        title: "Prime Lane Motors",
        slug: "prime-lane-motors",
        category: "Web App",
        description: "Premium pre-owned car dealership platform.",
        longDescription: "A modern, high-performance website for Prime Lane Motors, featuring an inventory management system, financing calculators, and a seamless user experience for car buyers in British Columbia.",
        challenge: "Prime Lane Motors relied on legacy software that made inventory updates slow and mobile browsing impossible. They needed a high-speed, SEO-optimized platform to compete with major dealerships.",
        solution: "We built a headless Next.js application integrated with their existing CRM. We focused on 'Instant Load' times for images and a mobile-first design that allows customers to apply for financing in under 3 minutes.",
        stats: [
            { label: "Page Speed", value: "0.8s" },
            { label: "Mobile Traffic", value: "+140%" },
            { label: "Lead Gen", value: "+45%" },
        ],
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
        challenge: "Data was scattered across Excel sheets and varied software, leading to reconciliation errors and slow client reporting periods.",
        solution: "We engineered a secure internal dashboard with role-based access control. The system automates monthly reporting and provides real-time visualization of tax liabilities for their clients.",
        stats: [
            { label: "Hours Saved/Wk", value: "25+" },
            { label: "Data Accuracy", value: "99.9%" },
            { label: "Client Satisfaction", value: "5/5" },
        ],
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
        challenge: "The bank's existing tool was sluggish and failed to render real-time websocket data without crashing the browser on low-end devices.",
        solution: "We utilized WebWorkers to offload data processing and implemented a virtualization strategy for the data grids, allowing smooth rendering of 1M+ rows without lag.",
        stats: [
            { label: "Data Latency", value: "<50ms" },
            { label: "Concurrent Users", value: "50k+" },
            { label: "Uptime", value: "99.99%" },
        ],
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
        challenge: "High cart abandonment rates due to complex checkout flows and slow mobile performance during peak sales events like Black Friday.",
        solution: "We migrated to a headless Shopify storefront with a custom checkout experience. We implemented optimistic UI updates to make the cart feel instant.",
        stats: [
            { label: "Conversion Rate", value: "+25%" },
            { label: "Cart Abandonment", value: "-15%" },
            { label: "Revenue Lift", value: "$2.4M" },
        ],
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
        challenge: "Doctors were spending too much time on paperwork and not enough with patients. Patient data privacy compliance (HIPAA) was a major concern.",
        solution: "We developed a secure, encrypted mobile app with biometric login. Usage of voice-to-text features allowed doctors to take notes 3x faster.",
        stats: [
            { label: "Admin Time", value: "-40%" },
            { label: "Security Audit", value: "Passed" },
            { label: "Patient Engmt", value: "+60%" },
        ],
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
        challenge: "Trust is hard to earn in Crypto. The client needed a platform that looked impenetrable and performed faster than Binance.",
        solution: "We used Rust for the matching engine and Next.js for the frontend. We implemented a novel multi-signature wallet system for enhanced security.",
        stats: [
            { label: "Transactions/Sec", value: "100k" },
            { label: "Latency", value: "1ms" },
            { label: "Hacks", value: "0" },
        ],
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
        challenge: "Fragmented ecosystem. Users had to use 5 different apps to control their home devices.",
        solution: "We built a unified protocol bridge that connects to Zigbee, Z-Wave, and WiFi devices, presenting them in a single, beautiful 3D interface.",
        stats: [
            { label: "Devices Supported", value: "500+" },
            { label: "App Store Rating", value: "4.8" },
            { label: "Active Users", value: "12k" },
        ],
        image: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?auto=format&fit=crop&w=800&q=80",
        tags: ["Flutter", "IoT", "Firebase"],
        client: "SmartLiving",
        year: "2023",
    },
];

import { CheckCircle2 } from "lucide-react"; // Import this if not available at top

export const TESTIMONIALS = [
    {
        name: "Natasha",
        role: "Founder, Trona App",
        content: "Expinsoft did a good job helping with the early stage of my startup’s landing page. Professional, responsive, and handled the setup and technical issues well. Thank you for your work!",
    },
    {
        name: "Anum Khowaja",
        role: "Founder, Ak Fintax Advisors",
        content: "I had a fantastic experience working with Expinsoft and their team,  who created a custom web application for my accounting firm. The application is incredibly smooth, user-friendly, and allows us to handle multiple tasks effortlessly. Team was extremely creative, responsive, and met every request I made in a timely manner. Their work has truly made our day-to-day operations more efficient. I highly recommend Expinsoft to anyone looking for a skilled and reliable team.",
    },
    {
        name: "Abdul Majeed",
        role: "co-founder,Prime Lane Motors",
        content: "Expinsoft helped me create my business website, it was in perfect way I wanted and tailored some twicks how I wanted, setup great seo’s which helped me show my website on top, and got me some great business.",
    },
    {
        name: "Philip Jackson",
        role: "Founder, BLB Media",
        content: "ExpinSoft team handled my website with great professionalism. They were always available to answer my questions and made sure everything was working perfectly. The design is clean, modern, and exactly what I had in mind.",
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

export const HOMEPAGE_PROCESS = [
    {
        title: "Discovery",
        description: "We dive deep into your business goals, user needs, and market landscape to define a clear path forward.",
        icon: Search,
    },
    {
        title: "Strategy & Design",
        description: "We architect scalable systems and craft intuitive interfaces that align with your brand identity.",
        icon: PenTool,
    },
    {
        title: "Agile Development",
        description: "Our engineering team builds robust solutions using modern tech stacks, ensuring high performance and security.",
        icon: Code,
    },
    {
        title: "Launch & Scale",
        description: "We deploy with confidence and provide ongoing support to help your product grow and evolve.",
        icon: Rocket,
    },
];
