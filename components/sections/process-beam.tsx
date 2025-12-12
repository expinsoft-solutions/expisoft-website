"use client";

import { Section } from "@/components/ui/section";
import { HOMEPAGE_PROCESS } from "@/lib/data";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

export function ProcessBeam() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start center", "end center"],
    });

    const scaleY = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <Section id="process" className="relative py-32 overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] bg-primary/5 rounded-full blur-[150px] pointer-events-none" />

            <div className="text-center max-w-3xl mx-auto mb-24 relative z-10">
                <h2 className="text-5xl md:text-6xl font-bold tracking-tighter mb-6">
                    The Blueprint for Success
                </h2>
                <p className="text-xl text-muted-foreground">
                    From concept to launch, we follow a rigorous methodology to ensure excellence.
                </p>
            </div>

            <div ref={containerRef} className="relative max-w-5xl mx-auto">
                {/* Central Beam Line Background */}
                <div className="absolute left-[30px] md:left-1/2 top-0 bottom-0 w-1 bg-white/5 md:-translate-x-1/2 rounded-full" />

                {/* Animated Beam */}
                <motion.div
                    style={{ scaleY, transformOrigin: "top" }}
                    className="absolute left-[30px] md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-blue-500 to-purple-500 md:-translate-x-1/2 rounded-full shadow-[0_0_20px_2px_rgba(59,130,246,0.5)] z-0"
                />

                <div className="space-y-24 md:space-y-40 relative z-10">
                    {HOMEPAGE_PROCESS.map((step, index) => {
                        const isEven = index % 2 === 0;

                        return (
                            <div key={index} className={cn(
                                "relative flex items-center gap-12 md:gap-24",
                                isEven ? "md:flex-row" : "md:flex-row-reverse"
                            )}>
                                {/* Icon Node */}
                                <div className="absolute left-[30px] md:left-1/2 -translate-x-1/2 flex items-center justify-center w-16 h-16 rounded-full bg-black border-4 border-white/10 z-20 shadow-xl group">
                                    <div className="w-4 h-4 rounded-full bg-white/20 group-hover:bg-primary transition-colors duration-500" />
                                    <div className="absolute inset-0 rounded-full border border-primary/50 opacity-0 group-hover:opacity-100 animate-ping" />
                                </div>

                                {/* Content Card */}
                                <div className={cn(
                                    "pl-24 md:pl-0 w-full md:w-1/2",
                                    isEven ? "md:text-right md:pr-12" : "md:text-left md:pl-12"
                                )}>
                                    <motion.div
                                        initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true, margin: "-100px" }}
                                        className="bg-card/30 backdrop-blur-md border border-white/10 p-8 rounded-3xl hover:border-primary/30 transition-colors duration-500 shadow-lg group/card"
                                    >
                                        <div className={cn(
                                            "w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6",
                                            isEven ? "md:ml-auto" : ""
                                        )}>
                                            <step.icon className="w-6 h-6" />
                                        </div>
                                        <h3 className="text-2xl md:text-3xl font-bold mb-4">{step.title}</h3>
                                        <p className="text-muted-foreground leading-relaxed text-lg">
                                            {step.description}
                                        </p>
                                    </motion.div>
                                </div>

                                {/* Empty spacer for grid alignment */}
                                <div className="hidden md:block w-1/2" />
                            </div>
                        );
                    })}
                </div>
            </div>
        </Section>
    );
}
