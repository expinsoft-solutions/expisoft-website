"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PORTFOLIO } from "@/lib/data";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BentoGrid } from "@/components/ui/bento-grid";
import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All", "Web App", "Mobile App", "E-commerce"];

export function PortfolioGrid() {
    const [filter, setFilter] = useState("All");

    const filteredProjects = PORTFOLIO.filter(
        (project) => filter === "All" || project.category === filter
    );

    return (
        <div className="space-y-12">
            <div className="flex flex-wrap justify-center gap-4">
                {CATEGORIES.map((category) => (
                    <Button
                        key={category}
                        variant={filter === category ? "default" : "outline"}
                        onClick={() => setFilter(category)}
                        className={cn(
                            "rounded-full px-6 transition-all",
                            filter === category ? "scale-105" : "hover:scale-105"
                        )}
                    >
                        {category}
                    </Button>
                ))}
            </div>

            <BentoGrid className="max-w-7xl mx-auto">
                <AnimatePresence>
                    {filteredProjects.map((project, i) => (
                        <motion.div
                            key={project.slug}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.3 }}
                            className={cn(
                                "rounded-xl group/bento hover:shadow-xl transition duration-200 shadow-input dark:shadow-none p-4 dark:bg-black dark:border-white/[0.2] bg-white border border-transparent justify-between flex flex-col space-y-4",
                                (i === 3 || i === 6) ? "md:col-span-2" : ""
                            )}
                        >
                            <Link href={`/portfolio/${project.slug}`} className="block h-full w-full">
                                <SpotlightCard className="h-full group hover:border-primary/50 transition-colors duration-500 overflow-hidden relative border-transparent bg-transparent shadow-none">
                                    <div className="relative h-64 w-full overflow-hidden rounded-xl">
                                        <Image
                                            src={project.image}
                                            alt={project.title}
                                            fill
                                            className="object-cover group-hover:scale-110 transition-transform duration-700"
                                        />
                                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                            <span className="text-white font-medium px-4 py-2 rounded-full border border-white/30 bg-black/30 backdrop-blur-sm">
                                                View Case Study
                                            </span>
                                        </div>
                                    </div>
                                    <div className="pt-4 px-2">
                                        <div className="flex justify-between items-start mb-2">
                                            <CardTitle className="text-xl bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70 mb-1">
                                                {project.title}
                                            </CardTitle>
                                            <Badge variant="outline" className="mb-2 bg-primary/10 text-primary border-primary/20">
                                                {project.category}
                                            </Badge>
                                        </div>
                                        <CardDescription className="text-base leading-relaxed text-muted-foreground/80 group-hover:text-muted-foreground transition-colors line-clamp-2 mb-4">
                                            {project.description}
                                        </CardDescription>
                                        <div className="flex flex-wrap gap-2">
                                            {project.tags.slice(0, 3).map((tag) => (
                                                <Badge key={tag} variant="secondary" className="text-xs bg-secondary/50">
                                                    {tag}
                                                </Badge>
                                            ))}
                                        </div>
                                    </div>
                                </SpotlightCard>
                            </Link>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </BentoGrid>
        </div>
    );
}
