"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import React from "react";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
    children: React.ReactNode;
    className?: string;
    id?: string;
    delay?: number;
}

export const Section = React.forwardRef<HTMLElement, SectionProps>(
    ({ children, className, id, delay = 0, ...props }, ref) => {
        return (
            <section
                ref={ref}
                id={id}
                className={cn("py-16 md:py-24 px-4 md:px-8 max-w-7xl mx-auto", className)}
                {...props}
            >
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: delay }}
                >
                    {children}
                </motion.div>
            </section>
        );
    }
);
Section.displayName = "Section";
