"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { TextScramble } from "@/components/ui/text-scramble";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
// Globe removed for performance optimization
// import dynamic from "next/dynamic";
// const Globe = dynamic(() => import("@/components/ui/globe").then((mod) => mod.Globe), {
//     ssr: false,
//     loading: () => <div className="w-full h-full bg-transparent" />,
// });

export function Hero() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <section ref={ref} id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Premium Architectural Grid Background - Full Width */}
            <div className="absolute inset-0 -z-10 h-full w-full bg-background">
                {/* Radial Gradient for "Spotlight" effect */}
                <div className="absolute h-full w-full bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-[0.03]" />

                {/* Main Grid Lines */}
                <svg className="absolute inset-0 w-full h-full opacity-[0.02] dark:opacity-[0.05]" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="hero-grid" width="80" height="80" patternUnits="userSpaceOnUse">
                            <path d="M 80 0 L 0 0 0 80" fill="none" stroke="currentColor" strokeWidth="1" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#hero-grid)" />
                </svg>

                {/* Glowing Orb Top Center */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-primary/20 opacity-30 blur-[100px] rounded-full pointer-events-none" />
            </div>

            {/* Content Container */}
            <div className="container mx-auto px-4 md:px-6 relative z-10 pt-32 pb-16 md:pt-48 md:pb-32">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="space-y-8"
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="inline-flex items-center rounded-full border border-primary/10 bg-primary/5 px-4 py-1.5 text-sm font-medium text-foreground backdrop-blur-sm shadow-sm"
                        >
                            <span className="flex h-2 w-2 rounded-full bg-emerald-500 mr-2 animate-pulse" />
                            Premier Digital Transformation Agency
                        </motion.div>

                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.9] text-foreground">
                            Digital <br />
                            <span className="text-muted-foreground/50">Excellence.</span>
                        </h1>

                        <p className="text-xl text-muted-foreground max-w-[500px] leading-relaxed font-light">
                            We engineer scalable digital solutions for forward-thinking enterprises. Elevate your brand with precision code and visionary design.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <MagneticButton>
                                <Button size="lg" className="text-lg px-8 h-14 rounded-full bg-foreground text-background hover:bg-foreground/90 shadow-2xl transition-all hover:scale-105" asChild>
                                    <Link href="#contact">
                                        Start Your Project <ArrowRight className="ml-2 h-5 w-5" />
                                    </Link>
                                </Button>
                            </MagneticButton>
                            <Button variant="ghost" size="lg" className="text-lg px-8 h-14 rounded-full text-foreground hover:bg-foreground/5 backdrop-blur-sm transition-all hover:scale-105 border border-border/50" asChild>
                                <Link href="#portfolio">
                                    View Our Work
                                </Link>
                            </Button>
                        </div>
                    </motion.div>

                    <motion.div
                        style={{ y, opacity }}
                        className="relative h-[500px] lg:h-[700px] w-full perspective-1000"
                    >
                        <motion.div
                            initial={{ opacity: 0, rotateY: -30, scale: 0.8 }}
                            animate={{ opacity: 1, rotateY: -12, scale: 1 }}
                            transition={{ duration: 1.2, ease: "easeOut" }}
                            whileHover={{ rotateY: 0, scale: 1.05 }}
                            className="relative w-full h-full transform-style-3d transition-transform duration-500"
                        >
                            <div className="relative w-full h-full flex items-center justify-center">
                                {/* Static Placeholder for Performance */}
                                <div className="w-[300px] h-[300px] md:w-[450px] md:h-[450px] rounded-full bg-gradient-to-br from-primary/20 to-purple-500/20 blur-3xl animate-pulse" />
                                <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px] mask-image:radial-gradient(ellipse_at_center,white,transparent)" />
                            </div>

                            {/* Glass Overlay Card */}
                            <div className="absolute bottom-10 right-10 p-6 rounded-2xl bg-card/40 backdrop-blur-xl border border-border/50 shadow-xl max-w-xs transform translate-z-20">
                                <div className="text-sm font-medium text-muted-foreground">Latest Project</div>
                                <div className="text-lg font-bold text-card-foreground">FinTech Dashboard</div>
                                <div className="mt-2 h-1 w-full bg-primary/20 rounded-full overflow-hidden">
                                    <div className="h-full w-3/4 bg-primary rounded-full" />
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
