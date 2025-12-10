import { PortfolioGrid } from "@/components/sections/portfolio-grid";
import { Section } from "@/components/ui/section";

export default function PortfolioPage() {
    return (
        <main className="pt-24">
            <Section className="text-center space-y-4">
                <h1 className="text-5xl md:text-7xl font-bold tracking-tighter">Our Work</h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                    A showcase of our most impactful projects and digital transformations.
                </p>
            </Section>
            <Section>
                <PortfolioGrid />
            </Section>

            <Section>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    {[
                        { label: "Projects Delivered", value: "500+" },
                        { label: "Client Retention", value: "98%" },
                        { label: "Countries Served", value: "25+" },
                        { label: "Team Experts", value: "50+" },
                    ].map((stat, i) => (
                        <div key={i} className="space-y-2">
                            <div className="text-4xl md:text-5xl font-bold text-primary">{stat.value}</div>
                            <div className="text-muted-foreground font-medium">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </Section>
        </main>
    );
}
