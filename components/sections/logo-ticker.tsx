"use client";

import { motion } from "framer-motion";

import { TechIcons } from "@/components/ui/tech-icons";

const logos = [
    { name: "Next.js", icon: TechIcons.NextJS },
    { name: "React", icon: TechIcons.React },
    { name: "Tailwind", icon: TechIcons.Tailwind },
    { name: "Framer", icon: TechIcons.Framer },
    { name: "Vercel", icon: TechIcons.Vercel },
    { name: "Node.js", icon: TechIcons.NodeJS },
    { name: "TypeScript", icon: TechIcons.TypeScript },
    { name: "Supabase", icon: TechIcons.Supabase },
];

export const LogoTicker = () => {
    return (
        <div className="py-10 bg-black/[0.96] antialiased relative overflow-hidden border-b border-white/[0.05]">
            <div className="container mx-auto px-4 md:px-6">
                <h3 className="text-center text-muted-foreground/60 text-xs font-semibold mb-8 uppercase tracking-[0.2em]">
                    Powering Next-Gen Applications
                </h3>
                <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_20%,white_80%,transparent)]">
                    <motion.div
                        initial={{ x: 0 }}
                        animate={{ x: "-50%" }}
                        transition={{
                            duration: 30,
                            repeat: Infinity,
                            ease: "linear",
                        }}
                        className="flex gap-16 pr-16 items-center"
                    >
                        {logos.map((logo) => (
                            <div key={logo.name} className="flex items-center gap-2 group cursor-default">
                                <logo.icon className="h-8 w-auto text-white/40 group-hover:text-white transition-colors duration-300" />
                            </div>
                        ))}
                        {logos.map((logo) => (
                            <div key={`${logo.name}-duplicate`} className="flex items-center gap-2 group cursor-default">
                                <logo.icon className="h-8 w-auto text-white/40 group-hover:text-white transition-colors duration-300" />
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </div>
    );
};
