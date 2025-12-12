import { SERVICES } from "@/lib/data";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import { SpotlightCard } from "@/components/ui/spotlight-card";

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
        <main className="min-h-screen pt-24 pb-24">
            {/* Hero Section */}
            <Section className="relative overflow-hidden mb-24">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
                <div className="max-w-4xl relative z-10">
                    <Link href="/services" className="inline-flex items-center text-muted-foreground hover:text-primary mb-8 transition-colors">
                        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Services
                    </Link>
                    <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-8 text-primary">
                        <service.icon className="w-8 h-8" />
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
                        {service.title}
                    </h1>
                    <p className="text-xl md:text-2xl text-muted-foreground font-light leading-relaxed max-w-2xl">
                        {service.longDescription}
                    </p>

                    <div className="flex gap-4 mt-8">
                        <Button size="lg" className="text-lg px-8 h-14 rounded-full" asChild>
                            <Link href="/estimator">Get an Estimate <ArrowRight className="ml-2 h-5 w-5" /></Link>
                        </Button>
                    </div>
                </div>
            </Section>

            {/* Features Grid */}
            <Section className="mb-24">
                <h2 className="text-3xl font-bold mb-12">Key Features</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {service.features.map((feature, i) => (
                        <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/5 flex items-start gap-4">
                            <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0" />
                            <span className="font-medium text-lg">{feature}</span>
                        </div>
                    ))}
                </div>
            </Section>

            {/* Process Timeline */}
            <Section className="mb-24">
                <h2 className="text-3xl font-bold mb-12">Our Process</h2>
                <div className="relative">
                    {/* Connecting Line */}
                    <div className="absolute left-[27px] top-4 bottom-4 w-0.5 bg-gradient-to-b from-primary to-transparent md:left-1/2 md:-translate-x-1/2" />

                    <div className="space-y-12">
                        {service.process?.map((step, i) => (
                            <div key={i} className={`relative flex gap-8 items-start md:items-center ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                                {/* Icon Bubble */}
                                <div className="relative z-10 h-14 w-14 rounded-full bg-background border-4 border-primary/20 flex items-center justify-center flex-shrink-0 md:absolute md:left-1/2 md:-translate-x-1/2">
                                    <div className="h-3 w-3 rounded-full bg-primary" />
                                </div>

                                {/* Content Card */}
                                <div className="flex-1 md:w-1/2">
                                    <SpotlightCard className={`p-8 bg-card/40 backdrop-blur border-white/5 ${i % 2 === 0 ? 'md:mr-12' : 'md:ml-12'}`}>
                                        <div className="flex items-center gap-4 mb-4">
                                            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                                                {/* @ts-ignore */}
                                                <step.icon className="w-5 h-5" />
                                            </div>
                                            <div className="text-sm font-bold text-primary tracking-widest uppercase">Step 0{i + 1}</div>
                                        </div>
                                        <h3 className="text-2xl font-bold mb-2">{step.title}</h3>
                                        <p className="text-muted-foreground">{step.description}</p>
                                    </SpotlightCard>
                                </div>
                                {/* Spacer for the other side */}
                                <div className="hidden md:block md:w-1/2" />
                            </div>
                        ))}
                    </div>
                </div>
            </Section>

            {/* Bottom CTA */}
            <Section>
                <div className="bg-gradient-to-r from-primary/10 to-blue-600/10 rounded-3xl p-12 md:p-24 text-center border border-primary/10">
                    <h2 className="text-4xl font-bold mb-6">Ready to scale your {service.title}?</h2>
                    <Button size="lg" className="h-14 px-8 text-lg rounded-full" asChild>
                        <Link href="/contact">Book a Consultation</Link>
                    </Button>
                </div>
            </Section>
        </main>
    );
}
