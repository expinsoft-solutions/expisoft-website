"use client";

import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { PORTFOLIO } from "@/lib/data";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

// Card Component
function Card({
    project,
    index,
    total,
    progress,
    range,
    targetScale,
}: {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    project: any;
    index: number;
    total: number;
    progress: MotionValue<number>;
    range: number[];
    targetScale: number;
}) {
    const container = useRef(null);
    const { scrollYProgress } = useScroll({
        target: container,
        offset: ["start end", "start start"],
    });

    const imageScale = useTransform(scrollYProgress, [0, 1], [2, 1]);
    const scale = useTransform(progress, range, [1, targetScale]);

    return (
        <div
            ref={container}
            className="h-[100vh] flex items-center justify-center sticky top-0"
        >
            <motion.div
                style={{
                    scale,
                    top: `calc(-5vh + ${index * 25}px)`,
                }}
                className="flex flex-col relative -top-[25%] h-[500px] w-full max-w-5xl rounded-3xl p-10 origin-top bg-card/80 backdrop-blur-md border border-white/10 shadow-2xl"
            >
                <div className="flex h-full gap-10 flex-col md:flex-row">
                    {/* Content Side */}
                    <div className="w-full md:w-[40%] flex flex-col justify-between relative z-20">
                        <div>
                            <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-4 border border-primary/20">
                                {project.category}
                            </span>
                            <h2 className="text-3xl font-bold mb-4">{project.title}</h2>
                            <p className="text-muted-foreground leading-relaxed">{project.description}</p>

                            <div className="flex flex-wrap gap-2 mt-6">
                                {project.tags.map((tag: string, i: number) => (
                                    <span key={i} className="text-xs bg-secondary/50 px-2 py-1 rounded text-secondary-foreground">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="mt-8">
                            <Button className="w-full md:w-auto gap-2 group" asChild>
                                <Link href={`/portfolio/${project.slug}`}>
                                    View Case Study
                                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                                </Link>
                            </Button>
                        </div>
                    </div>

                    {/* Image Side */}
                    <div className="w-full md:w-[60%] h-full rounded-2xl overflow-hidden relative border border-white/5 bg-muted">
                        <motion.div
                            style={{ scale: imageScale }}
                            className="w-full h-full"
                        >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={project.image}
                                alt={project.title}
                                className="w-full h-full object-cover"
                            />
                        </motion.div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}

export function PortfolioStack() {
    const container = useRef(null);
    const { scrollYProgress } = useScroll({
        target: container,
        offset: ["start start", "end end"],
    });

    return (
        <div ref={container} id="portfolio" className="relative mt-[20vh] mb-[20vh]">

            {/* Header for the section */}
            <div className="container mx-auto px-4 mb-24 text-center">
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Selected Work</h2>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                    Explore our recent success stories.
                </p>
            </div>

            {PORTFOLIO.map((project, index) => {
                const targetScale = 1 - (PORTFOLIO.length - index) * 0.05;
                return (
                    <Card
                        key={index}
                        index={index}
                        project={project}
                        total={PORTFOLIO.length}
                        progress={scrollYProgress}
                        range={[index * 0.25, 1]}
                        targetScale={targetScale}
                    />
                );
            })}
        </div>
    );
}
