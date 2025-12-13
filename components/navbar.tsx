"use client";

import Link from "next/link";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { NAV_LINKS } from "@/lib/data";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, useScroll } from "framer-motion";
import { cn } from "@/lib/utils";

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const { scrollY } = useScroll();
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        return scrollY.on("change", (latest: number) => {
            setIsScrolled(latest > 50);
        });
    }, [scrollY]);

    return (
        <motion.header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out",
                isScrolled ? "top-4" : "top-0"
            )}
        >
            <div
                className={cn(
                    "mx-auto transition-all duration-300 ease-in-out flex items-center justify-between px-6 py-4 gap-8",
                    isScrolled
                        ? "max-w-5xl rounded-full bg-background/70 backdrop-blur-2xl border border-border shadow-2xl shadow-black/5"
                        : "max-w-7xl bg-transparent"
                )}
            >
                <Link href="/" className="flex items-center gap-2">
                    <Logo className="text-foreground" />
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-8">
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                        >
                            {link.label}
                        </Link>
                    ))}
                    <ThemeToggle />
                    <Button asChild size={isScrolled ? "sm" : "default"} className="rounded-full">
                        <Link href="/contact">Get Started</Link>
                    </Button>
                </nav>

                {/* Mobile Menu Toggle */}
                <div className="flex items-center gap-4 md:hidden">
                    <ThemeToggle />
                    <button onClick={() => setIsOpen(!isOpen)} className="text-foreground">
                        {isOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation */}
            {
                isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="md:hidden absolute top-full left-0 right-0 bg-background border-b border-white/10 p-6 space-y-4 shadow-2xl z-50 overflow-hidden"
                    >
                        {NAV_LINKS.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="block text-lg font-medium text-foreground hover:text-primary transition-colors py-2"
                                onClick={() => setIsOpen(false)}
                            >
                                {link.label}
                            </Link>
                        ))}
                        <div className="pt-4 border-t border-white/5">
                            <Button className="w-full h-12 text-lg" asChild>
                                <Link href="/contact" onClick={() => setIsOpen(false)}>
                                    Get Started
                                </Link>
                            </Button>
                        </div>
                    </motion.div>
                )
            }
        </motion.header >
    );
}
