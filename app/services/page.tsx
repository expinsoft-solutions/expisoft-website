import { Services as ServicesSection } from "@/components/sections/services";
import { Section } from "@/components/ui/section";
import { TechIcons } from "@/components/ui/tech-icons";

export default function ServicesPage() {
    return (
        <main className="pt-24">
            <ServicesSection />

            <Section className="bg-muted/10">
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <h2 className="text-3xl font-bold mb-4">Our Technology Stack</h2>
                    <p className="text-lg text-muted-foreground">
                        We leverage the latest and most robust technologies to build scalable solutions.
                    </p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-8 max-w-4xl mx-auto">
                    {[
                        { name: "React", Icon: TechIcons.React },
                        { name: "Next.js", Icon: TechIcons.NextJS },
                        { name: "TypeScript", Icon: TechIcons.TypeScript },
                        { name: "Node.js", Icon: TechIcons.NodeJS },
                        { name: "Python", Icon: TechIcons.Python },
                        { name: "AWS", Icon: TechIcons.AWS },
                        { name: "Docker", Icon: TechIcons.Docker },
                        { name: "PostgreSQL", Icon: TechIcons.PostgreSQL },
                        { name: "GraphQL", Icon: TechIcons.GraphQL },
                        { name: "Tailwind", Icon: TechIcons.Tailwind },
                    ].map((tech) => (
                        <div key={tech.name} className="flex flex-col items-center gap-3 group">
                            <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-background border border-border group-hover:border-primary/50 group-hover:scale-110 transition-all duration-300 shadow-sm">
                                <tech.Icon className="w-8 h-8 transition-transform" />
                            </div>
                            <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                                {tech.name}
                            </span>
                        </div>
                    ))}
                </div>
            </Section>
        </main>
    );
}
