"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { useRef } from "react";

export function Hero() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    // 3D Tilt Effect State
    const x = useMotionValue(0);
    const yRotate = useMotionValue(0);

    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(yRotate);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const { clientX, clientY, currentTarget } = e;
        const { width, height, left, top } = currentTarget.getBoundingClientRect();

        const xPct = (clientX - left) / width - 0.5;
        const yPct = (clientY - top) / height - 0.5;

        x.set(xPct * 20); // Rotate Y axis based on X mouse position
        yRotate.set(yPct * -20); // Rotate X axis based on Y mouse position
    };

    const handleMouseLeave = () => {
        x.set(0);
        yRotate.set(0);
    };

    return (
        <section ref={ref} id="hero" className="relative min-h-[120vh] flex flex-col items-center justify-start pt-32 overflow-hidden">

            {/* Background Atmosphere - kept separate from global particles for section specific mood */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="absolute top-[-10%] w-full h-[600px] bg-primary/10 blur-[150px] rounded-full mix-blend-screen" />
            </div>

            <div className="container mx-auto px-4 relative z-10 flex flex-col items-center text-center">

                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="mb-6 md:mb-8 inline-flex items-center rounded-full border border-primary/20 bg-background/50 px-3 py-1 md:px-4 md:py-1.5 text-xs md:text-sm font-medium text-foreground backdrop-blur-md shadow-[0_0_15px_rgba(59,130,246,0.2)]"
                >
                    <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
                    Premier Digital Transformation Agency
                </motion.div>

                {/* Main Heading */}
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-foreground mb-4 md:mb-6"
                >
                    Digital <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400 drop-shadow-lg">Excellence.</span>
                </motion.h1>

                {/* Subheading */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="text-base sm:text-lg md:text-2xl text-muted-foreground/80 max-w-2xl mb-8 md:mb-10 font-light px-4"
                >
                    We engineer scalable digital solutions for forward-thinking enterprises. Elevate your brand with precision code and visionary design.
                </motion.p>

                {/* CTAs */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                    className="flex flex-col sm:flex-row gap-4 mb-12 md:mb-20 w-full sm:w-auto px-4"
                >
                    <MagneticButton>
                        <Button size="lg" className="w-full sm:w-auto text-base md:text-lg px-8 h-12 md:h-14 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-all hover:scale-105" asChild>
                            <Link href="#contact">
                                Start Your Project <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                        </Button>
                    </MagneticButton>
                    <Button variant="ghost" size="lg" className="w-full sm:w-auto text-base md:text-lg px-8 h-12 md:h-14 rounded-full text-foreground hover:bg-primary/5 backdrop-blur-sm transition-all hover:scale-105 border border-primary/20 hover:border-primary/40" asChild>
                        <Link href="#portfolio">
                            View Our Work
                        </Link>
                    </Button>
                </motion.div>

                {/* 3D Floating Dashboard Container */}
                <motion.div
                    style={{ y, opacity, perspective: "1200px" }}
                    className="w-full max-w-6xl mx-auto h-[300px] md:h-[600px] relative z-20 group"
                    onMouseMove={handleMouseMove}
                    onMouseLeave={handleMouseLeave}
                >
                    {/* The Tiltable Element */}
                    <motion.div
                        style={{
                            rotateY: mouseXSpring,
                            rotateX: mouseYSpring,
                            transformStyle: "preserve-3d"
                        }}
                        className="relative w-full h-full rounded-xl border border-white/10 bg-black/40 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden"
                    >
                        {/* Glow Behind */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-purple-500/10 opacity-50 mix-blend-overlay" />

                        {/* Fake UI / Dashboard Content (Instead of an image for now, CSS drawn UI) */}
                        <div className="absolute inset-0 flex flex-col p-6">
                            {/* App Header */}
                            <div className="w-full h-12 border-b border-white/10 flex items-center justify-between px-4 mb-6">
                                <div className="flex gap-2">
                                    <div className="w-3 h-3 rounded-full bg-red-500/50" />
                                    <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                                    <div className="w-3 h-3 rounded-full bg-green-500/50" />
                                </div>
                                <div className="h-6 w-1/3 bg-white/5 rounded-full" />
                                <div className="w-8 h-8 rounded-full bg-white/10" />
                            </div>

                            {/* App Body */}
                            <div className="flex-1 flex gap-6">
                                {/* Sidebar */}
                                <div className="w-60 hidden md:block h-full border-r border-white/10 p-4 space-y-4">
                                    {[1, 2, 3, 4].map(i => (
                                        <div key={i} className="h-10 w-full rounded-lg bg-white/5 animate-pulse" style={{ animationDelay: `${i * 0.1}s` }} />
                                    ))}
                                </div>

                                {/* Main Content */}
                                <div className="flex-1 space-y-6 p-4">
                                    <div className="flex gap-4">
                                        <div className="h-32 flex-1 rounded-xl bg-gradient-to-br from-primary/20 to-transparent border border-white/5 relative overflow-hidden group-hover:border-primary/50 transition-colors">
                                            <div className="absolute bottom-4 left-4 text-2xl font-bold">84%</div>
                                            <div className="absolute bottom-4 right-4 text-xs text-muted-foreground">Growth</div>
                                        </div>
                                        <div className="h-32 flex-1 rounded-xl bg-white/5 border border-white/5" />
                                        <div className="h-32 flex-1 rounded-xl bg-white/5 border border-white/5" />
                                    </div>
                                    <div className="h-64 w-full rounded-xl bg-white/5 border border-white/5 relative overflow-hidden">
                                        {/* Chart Line Simulation */}
                                        <svg className="absolute bottom-0 left-0 right-0 h-32 w-full" preserveAspectRatio="none">
                                            <path d="M0,100 C150,50 300,120 450,80 C600,40 750,90 900,20 L900,128 L0,128 Z" fill="rgba(59, 130, 246, 0.2)" />
                                            <path d="M0,100 C150,50 300,120 450,80 C600,40 750,90 900,20" fill="none" stroke="rgba(59, 130, 246, 0.8)" strokeWidth="3" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </motion.div>
                </motion.div>

            </div>
        </section>
    );
}
