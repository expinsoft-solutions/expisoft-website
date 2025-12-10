"use client";

import { Section } from "@/components/ui/section";
import { CheckCircle, Code, Users, Zap, Globe } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const FEATURES = [
    "Expert Team of Developers",
    "Agile Development Methodology",
    "Focus on Scalability & Performance",
    "Transparent Communication",
];

export function About() {
    return (
        <Section id="about" className="relative py-24 md:py-32 overflow-hidden">
            {/* Background Texture */}
            <div className="absolute inset-0 -z-10 h-full w-full bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] opacity-[0.03]" />

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary mb-6"
                    >
                        Who We Are
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6"
                    >
                        Not just an agency. <br />
                        <span className="text-muted-foreground">We are your growth partners.</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-lg md:text-xl text-muted-foreground leading-relaxed"
                    >
                        Founded on the belief that technology should solve real problems, EXPINSOFT transforms complex challenges into elegant, scalable digital solutions. We don't just build software; we build the infrastructure for your future success.
                    </motion.p>
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                    {/* Left Column: Visuals & Stats */}
                    <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Large Image Card */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="col-span-1 md:col-span-2 relative aspect-video md:aspect-[2/1] rounded-3xl overflow-hidden border border-border/50 group"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/20 z-0" />
                            {/* Abstract Geometric Placeholder */}
                            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-60 grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-105" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10" />

                            <div className="absolute bottom-0 left-0 p-8 z-20">
                                <h3 className="text-2xl font-bold text-white mb-2">Global Reach, Local Impact</h3>
                                <p className="text-white/80 max-w-md">
                                    Serving enterprise clients across 3 continents with 24/7 dedication.
                                </p>
                            </div>
                        </motion.div>

                        {/* Stat Card 1 */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-3xl p-8 flex flex-col justify-between h-full hover:border-primary/30 transition-colors"
                        >
                            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                                <Zap className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                                <div className="text-4xl font-bold text-foreground mb-1">$50M+</div>
                                <div className="text-sm text-muted-foreground font-medium">Revenue Generated</div>
                            </div>
                        </motion.div>

                        {/* Stat Card 2 */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-3xl p-8 flex flex-col justify-between h-full hover:border-emerald-500/30 transition-colors"
                        >
                            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center mb-6">
                                <Users className="w-6 h-6 text-emerald-500" />
                            </div>
                            <div>
                                <div className="text-4xl font-bold text-foreground mb-1">98%</div>
                                <div className="text-sm text-muted-foreground font-medium">Client Retention</div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Column: Values & Features */}
                    <div className="lg:col-span-5 space-y-8">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="bg-secondary/20 border border-border/50 rounded-3xl p-8"
                        >
                            <h3 className="text-2xl font-bold mb-6">Our Core Philosophy</h3>
                            <div className="space-y-6">
                                <div className="flex gap-4">
                                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center mt-1">
                                        <Code className="w-4 h-4 text-blue-500" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-foreground">Engineering Excellence</h4>
                                        <p className="text-sm text-muted-foreground mt-1">We don't compromise on code quality. Every line is written for performance, security, and scalability.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-purple-500/10 flex items-center justify-center mt-1">
                                        <Globe className="w-4 h-4 text-purple-500" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-foreground">Borderless Innovation</h4>
                                        <p className="text-sm text-muted-foreground mt-1">Our distributed team brings diverse perspectives to solve complex global challenges.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center mt-1">
                                        <CheckCircle className="w-4 h-4 text-amber-500" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-foreground">Outcome Driven</h4>
                                        <p className="text-sm text-muted-foreground mt-1">We focus on KPIs that matter—revenue, retention, and growth—not just vanity metrics.</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Our Journey / Milestones Section */}
                <div className="mt-24 max-w-4xl mx-auto">
                    <h3 className="text-3xl font-bold text-center mb-12">Our Journey</h3>
                    <div className="space-y-8">
                        {[
                            { year: "2015", title: "The Inception", desc: "Founded in a small garage with a vision to simplify complex enterprise software." },
                            { year: "2018", title: "Global Expansion", desc: "Opened our first international office and secured our 100th enterprise client." },
                            { year: "2021", title: "Tech Innovation Award", desc: "Recognized as 'Top Digital Agency' for our pioneering work in AI-driven interfaces." },
                            { year: "2024", title: "The Next Era", desc: "Doubling down on scalable infrastructure and launching our proprietary dev tools." }
                        ].map((milestone, i) => (
                            <motion.div
                                key={milestone.year}
                                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="flex flex-col md:flex-row gap-6 items-start md:items-center group"
                            >
                                <div className="flex-shrink-0 w-24 text-right hidden md:block">
                                    <span className="text-2xl font-bold text-primary/50 group-hover:text-primary transition-colors">{milestone.year}</span>
                                </div>

                                {/* Timeline Line */}
                                <div className="hidden md:flex flex-col items-center self-stretch mx-4">
                                    <div className="w-px h-full bg-border group-first:bg-gradient-to-b group-first:from-transparent group-first:to-border group-last:bg-gradient-to-t group-last:from-transparent group-last:to-border" />
                                    <div className="w-3 h-3 rounded-full border-2 border-primary bg-background z-10 my-1 group-hover:scale-125 transition-transform" />
                                    <div className="w-px h-full bg-border group-first:bg-gradient-to-b group-first:from-transparent group-first:to-border group-last:bg-gradient-to-t group-last:from-transparent group-last:to-border" />
                                </div>

                                <div className="flex-grow p-6 rounded-2xl bg-secondary/10 border border-white/5 hover:border-primary/20 transition-colors">
                                    <div className="md:hidden text-xl font-bold text-primary mb-2">{milestone.year}</div>
                                    <h4 className="text-xl font-bold mb-2">{milestone.title}</h4>
                                    <p className="text-muted-foreground">{milestone.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </Section>
    );
}
