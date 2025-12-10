"use client";

import { Section } from "@/components/ui/section";
import { CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { SERVICES } from "@/lib/data";
import { motion } from "framer-motion";

export function Services() {
    return (
        <Section id="services" className="relative overflow-hidden">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4 relative z-10">
                {/* Background Grid */}
                <div className="absolute inset-0 -z-10 h-full w-full bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] opacity-[0.03]" />
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70"
                >
                    Enterprise-Grade Software Services
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-lg text-muted-foreground"
                >
                    Comprehensive digital ecosystems designed to propel your business forward. We build the infrastructure for your future growth.
                </motion.p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
                {SERVICES.map((service, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <SpotlightCard className="h-full group border-transparent bg-card/50 hover:bg-card/80 hover:border-primary/20 transition-all duration-500 shadow-sm hover:shadow-md">
                            <CardHeader>
                                <div className="w-14 h-14 rounded-xl bg-primary/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 border border-primary/10">
                                    <service.icon className="h-6 w-6 text-foreground group-hover:text-primary transition-colors" />
                                </div>
                                <CardTitle className="text-xl mb-3 font-semibold tracking-tight">{service.title}</CardTitle>
                                <CardDescription className="text-base leading-relaxed text-muted-foreground/80 group-hover:text-muted-foreground transition-colors">
                                    {service.description}
                                </CardDescription>
                            </CardHeader>
                        </SpotlightCard>
                    </motion.div>
                ))}
            </div>
        </Section>
    );
}
