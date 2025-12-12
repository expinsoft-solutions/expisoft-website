import { PORTFOLIO } from "@/lib/data";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft, Calendar, User, ArrowRight, CheckCircle2 } from "lucide-react";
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
        <main className="min-h-screen pb-24">
            {/* Hero Section */}
            <div className="relative h-[60vh] md:h-[80vh] w-full overflow-hidden">
                <div className="absolute inset-0 bg-black/60 z-10" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src={project.image}
                    alt={project.title}
                    className="absolute inset-0 w-full h-full object-cover"
                />

                <div className="relative z-20 h-full container mx-auto px-4 flex flex-col justify-end pb-24">
                    <Link href="/" className="inline-flex items-center text-white/80 hover:text-white mb-8 transition-colors">
                        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
                    </Link>

                    <div className="space-y-4 max-w-4xl">
                        <div className="flex flex-wrap gap-2 animate-fade-in">
                            {project.tags.map((tag) => (
                                <Badge key={tag} className="bg-primary hover:bg-primary/90 text-primary-foreground border-none">
                                    {tag}
                                </Badge>
                            ))}
                        </div>
                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white mb-6">
                            {project.title}
                        </h1>
                        <p className="text-xl md:text-2xl text-white/80 max-w-2xl font-light">
                            {project.longDescription}
                        </p>
                    </div>
                </div>
            </div>

            <Section>
                {/* Key Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 -mt-24 relative z-30 mb-24">
                    {project.stats?.map((stat, i) => (
                        <div key={i} className="bg-card/90 backdrop-blur-xl border border-white/10 p-8 rounded-2xl shadow-xl flex flex-col items-center justify-center text-center group hover:-translate-y-1 transition-transform duration-300">
                            <div className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-primary to-blue-400 mb-2">
                                {stat.value}
                            </div>
                            <div className="text-muted-foreground font-medium uppercase tracking-wider text-sm">
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Challenge & Solution */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 mb-24">
                    <div>
                        <div className="inline-flex items-center gap-2 text-primary font-semibold mb-6 uppercase tracking-widest text-sm">
                            <span className="h-px w-8 bg-primary" /> The Challenge
                        </div>
                        <h3 className="text-3xl md:text-4xl font-bold mb-6">Identifying the bottleneck.</h3>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                            {project.challenge || "The client faced significant challenges in their digital infrastructure, resulting in operational inefficiencies and lost revenue opportunities."}
                        </p>
                    </div>
                    <div>
                        <div className="inline-flex items-center gap-2 text-primary font-semibold mb-6 uppercase tracking-widest text-sm">
                            <span className="h-px w-8 bg-primary" /> The Solution
                        </div>
                        <h3 className="text-3xl md:text-4xl font-bold mb-6">Engineering success.</h3>
                        <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                            {project.solution || "We implemented a cutting-edge technological framework tailored to their specific needs, ensuring scalability and robust performance."}
                        </p>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-3">
                                <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0" />
                                <span className="text-muted-foreground">Custom architecture design for maximum scalability.</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0" />
                                <span className="text-muted-foreground">Implementation of best-in-class security protocols.</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0" />
                                <span className="text-muted-foreground">Seamless integration with existing business workflows.</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Info Bar */}
                <div className="border-y border-white/10 py-12 mb-24">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        <div>
                            <div className="text-sm text-muted-foreground mb-2 flex items-center gap-2"><User className="w-4 h-4" /> Client</div>
                            <div className="font-semibold text-lg">{project.client}</div>
                        </div>
                        <div>
                            <div className="text-sm text-muted-foreground mb-2 flex items-center gap-2"><Calendar className="w-4 h-4" /> Year</div>
                            <div className="font-semibold text-lg">{project.year}</div>
                        </div>
                        <div>
                            <div className="text-sm text-muted-foreground mb-2">Category</div>
                            <div className="font-semibold text-lg">{project.category}</div>
                        </div>
                        <div>
                            <div className="text-sm text-muted-foreground mb-2">Deliverables</div>
                            <div className="font-semibold text-lg">Design, Dev, Support</div>
                        </div>
                    </div>
                </div>

                {/* CTA */}
                <div className="bg-primary/5 rounded-3xl p-12 md:p-24 text-center border border-primary/10 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[100px] pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/20 rounded-full blur-[100px] pointer-events-none" />

                    <h2 className="text-4xl md:text-5xl font-bold mb-6">Need results like this?</h2>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
                        We are ready to take your business to the next level. Let&apos;s build something extraordinary together.
                    </p>
                    <Button size="lg" className="text-lg px-8 h-14 rounded-full" asChild>
                        <Link href="/contact">Start Your Project <ArrowRight className="ml-2 h-5 w-5" /></Link>
                    </Button>
                </div>
            </Section>
        </main>
    );
}
