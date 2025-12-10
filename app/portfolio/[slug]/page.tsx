import { PORTFOLIO } from "@/lib/data";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft, Calendar, User } from "lucide-react";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";

export function generateStaticParams() {
    return PORTFOLIO.map((project) => ({
        slug: project.slug,
    }));
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
    const project = PORTFOLIO.find((p) => p.slug === params.slug);

    if (!project) {
        notFound();
    }

    return (
        <main className="pt-24 min-h-screen">
            <Section>
                <Link href="/portfolio" className="inline-flex items-center text-muted-foreground hover:text-primary mb-8 transition-colors">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back to Portfolio
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <div className="space-y-6 order-2 lg:order-1">
                        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter">{project.title}</h1>

                        <div className="flex flex-wrap gap-2">
                            {project.tags.map((tag) => (
                                <Badge key={tag} variant="secondary" className="text-sm px-3 py-1">
                                    {tag}
                                </Badge>
                            ))}
                        </div>

                        <p className="text-xl text-muted-foreground leading-relaxed">
                            {project.longDescription}
                        </p>

                        <div className="grid grid-cols-2 gap-6 pt-6 border-t border-border/50">
                            <div>
                                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                                    <User className="h-4 w-4" /> Client
                                </div>
                                <div className="font-semibold text-lg">{project.client}</div>
                            </div>
                            <div>
                                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                                    <Calendar className="h-4 w-4" /> Year
                                </div>
                                <div className="font-semibold text-lg">{project.year}</div>
                            </div>
                        </div>

                        <div className="pt-8">
                            <Button size="lg" className="text-lg px-8" asChild>
                                <Link href="/contact">Start a Project Like This</Link>
                            </Button>
                        </div>
                    </div>

                    <div className="order-1 lg:order-2 relative h-[300px] lg:h-[500px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl group">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={project.image}
                            alt={project.title}
                            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    </div>
                </div>
            </Section>
        </main>
    );
}
