import { SERVICES } from "@/lib/data";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft, CheckCircle } from "lucide-react";
import { notFound } from "next/navigation";

export function generateStaticParams() {
    return SERVICES.map((service) => ({
        slug: service.slug,
    }));
}

export default function ServicePage({ params }: { params: { slug: string } }) {
    const service = SERVICES.find((s) => s.slug === params.slug);

    if (!service) {
        notFound();
    }

    return (
        <main className="pt-24 min-h-screen">
            <Section>
                <Link href="/services" className="inline-flex items-center text-muted-foreground hover:text-primary mb-8 transition-colors">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back to Services
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <div className="space-y-6">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 text-primary mb-4">
                            <service.icon className="h-8 w-8" />
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter">{service.title}</h1>
                        <p className="text-xl text-muted-foreground leading-relaxed">
                            {service.longDescription}
                        </p>

                        <div className="pt-8">
                            <h3 className="text-2xl font-bold mb-4">Key Features</h3>
                            <ul className="space-y-3">
                                {service.features?.map((feature, index) => (
                                    <li key={index} className="flex items-center gap-3">
                                        <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                                        <span className="text-lg">{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="pt-8">
                            <Button size="lg" className="text-lg px-8" asChild>
                                <Link href="/contact">Get Started</Link>
                            </Button>
                        </div>
                    </div>

                    <div className="relative h-[400px] lg:h-auto rounded-3xl overflow-hidden bg-gradient-to-br from-primary/5 to-purple-500/5 border border-white/10 flex items-center justify-center">
                        {/* Placeholder for service visualization */}
                        <div className="text-9xl font-bold text-foreground/5 opacity-20 select-none">
                            {service.title.split(" ")[0]}
                        </div>
                    </div>
                </div>
            </Section>
        </main>
    );
}
