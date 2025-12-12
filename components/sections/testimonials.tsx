"use client";

import { Section } from "@/components/ui/section";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { TESTIMONIALS } from "@/lib/data";
import { Quote } from "lucide-react";
import { motion } from "framer-motion";

export function Testimonials() {
    return (
        <Section id="testimonials" className="relative overflow-hidden py-24">
            {/* Background elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="text-center max-w-3xl mx-auto mb-20 space-y-4 relative z-10">
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Client Stories</h2>
                <p className="text-xl text-muted-foreground">
                    Don&apos;t just take our word for it. Here&apos;s what our partners have to say.
                </p>
            </div>

            {/* Gradient Masks */}
            <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

            <div className="space-y-8 relative z-0">
                {/* Row 1: Left */}
                <motion.div
                    className="flex gap-6"
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{
                        repeat: Infinity,
                        ease: "linear",
                        duration: 40
                    }}
                >
                    {[...TESTIMONIALS, ...TESTIMONIALS, ...TESTIMONIALS, ...TESTIMONIALS].map((testimonial, index) => (
                        <Card key={index} className="w-[400px] flex-shrink-0 bg-white/5 border-white/10 backdrop-blur-md hover:border-primary/30 transition-colors shadow-lg">
                            <CardHeader>
                                <Quote className="h-6 w-6 text-primary mb-2 opacity-50" />
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <p className="text-lg font-light leading-relaxed text-foreground/90">&quot;{testimonial.content}&quot;</p>
                                <div className="flex items-center gap-3">
                                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-purple-500" />
                                    <div>
                                        <div className="font-semibold text-foreground">{testimonial.name}</div>
                                        <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </motion.div>

                {/* Row 2: Right */}
                <motion.div
                    className="flex gap-6"
                    initial={{ x: "-50%" }}
                    animate={{ x: ["-50%", "0%"] }}
                    transition={{
                        repeat: Infinity,
                        ease: "linear",
                        duration: 45
                    }}
                >
                    {[...TESTIMONIALS, ...TESTIMONIALS, ...TESTIMONIALS, ...TESTIMONIALS].map((testimonial, index) => (
                        <Card key={index} className="w-[400px] flex-shrink-0 bg-white/5 border-white/10 backdrop-blur-md hover:border-primary/30 transition-colors shadow-lg">
                            <CardHeader>
                                <Quote className="h-6 w-6 text-primary mb-2 opacity-50" />
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <p className="text-lg font-light leading-relaxed text-foreground/90">&quot;{testimonial.content}&quot;</p>
                                <div className="flex items-center gap-3">
                                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-emerald-500" />
                                    <div>
                                        <div className="font-semibold text-foreground">{testimonial.name}</div>
                                        <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </motion.div>
            </div>
        </Section>
    );
}
