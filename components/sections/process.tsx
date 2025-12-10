"use client";

import { Section } from "@/components/ui/section";
import { Search, Lightbulb, Code2, Rocket } from "lucide-react";
import { motion } from "framer-motion";

const steps = [
    {
        icon: Search,
        title: "Discovery",
        description: "We dive deep into your business goals, user needs, and market landscape to define a clear path forward.",
    },
    {
        icon: Lightbulb,
        title: "Strategy & Design",
        description: "We architect scalable systems and craft intuitive interfaces that align with your brand identity.",
    },
    {
        icon: Code2,
        title: "Agile Development",
        description: "Our engineering team builds robust solutions using modern tech stacks, ensuring high performance and security.",
    },
    {
        icon: Rocket,
        title: "Launch & Scale",
        description: "We deploy with confidence and provide ongoing support to help your product grow and evolve.",
    },
];

export function Process() {
    return (
        <Section id="process" className="relative border-b border-border/50">
            <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-bold tracking-tighter"
                >
                    How We Work
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-lg text-muted-foreground"
                >
                    A proven methodology designed to deliver exceptional results, on time and within budget.
                </motion.p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
                {/* Connecting Line (Desktop) */}
                <div className="hidden lg:block absolute top-12 left-0 w-full h-[2px] bg-border/50 -z-10" />

                {steps.map((step, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="relative flex flex-col items-center text-center group"
                    >
                        <div className="w-24 h-24 rounded-full bg-background border border-border flex items-center justify-center mb-6 relative z-10 group-hover:border-primary/50 group-hover:shadow-[0_0_30px_-10px_hsl(var(--primary))] transition-all duration-500">
                            <step.icon className="w-10 h-10 text-muted-foreground group-hover:text-primary transition-colors duration-500" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                        <p className="text-muted-foreground leading-relaxed text-sm">
                            {step.description}
                        </p>
                    </motion.div>
                ))}
            </div>
        </Section>
    );
}
