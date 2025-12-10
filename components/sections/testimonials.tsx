"use client";

import { Section } from "@/components/ui/section";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { TESTIMONIALS } from "@/lib/data";
import { Quote } from "lucide-react";
import { motion } from "framer-motion";

export function Testimonials() {
    return (
        <Section id="testimonials" className="overflow-hidden">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tighter">Client Stories</h2>
                <p className="text-lg text-muted-foreground">
                    Don&apos;t just take our word for it. Here&apos;s what our partners have to say.
                </p>
            </div>

            <div className="relative flex overflow-hidden group">
                <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-background to-transparent z-10" />
                <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-background to-transparent z-10" />

                <motion.div
                    className="flex gap-8 py-4"
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{
                        repeat: Infinity,
                        ease: "linear",
                        duration: 30
                    }}
                >
                    {[...TESTIMONIALS, ...TESTIMONIALS].map((testimonial, index) => (
                        <Card key={index} className="w-[350px] flex-shrink-0 bg-primary/5 border-white/5 backdrop-blur-sm hover:bg-primary/10 transition-colors">
                            <CardHeader>
                                <Quote className="h-8 w-8 text-primary mb-2" />
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <p className="text-lg italic text-muted-foreground leading-relaxed">&quot;{testimonial.content}&quot;</p>
                                <div>
                                    <div className="font-semibold text-foreground">{testimonial.name}</div>
                                    <div className="text-sm text-primary/80">{testimonial.role}</div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </motion.div>
            </div>
        </Section>
    );
}
