import { Services as ServicesSection } from "@/components/sections/services";
import { Section } from "@/components/ui/section";
import {
  IconReact,
  IconNextJS,
  IconTypeScript,
  IconNodeJS,
  IconPython,
  IconAWS,
  IconDocker,
  IconPostgreSQL,
  IconGraphQL,
  IconTailwind,
} from "@/components/ui/tech-icons";

export default function ServicesPage() {
  return (
    <main className="pt-24">
      <ServicesSection />

      <Section className="bg-muted/10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl font-bold mb-4">Our Technology Stack</h2>
          <p className="text-lg text-muted-foreground">
            We leverage the latest and most robust technologies to build
            scalable solutions.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 max-w-4xl mx-auto">
          {[
            { name: "React", Icon: IconReact },
            { name: "Next.js", Icon: IconNextJS },
            { name: "TypeScript", Icon: IconTypeScript },
            { name: "Node.js", Icon: IconNodeJS },
            { name: "Python", Icon: IconPython },
            { name: "AWS", Icon: IconAWS },
            { name: "Docker", Icon: IconDocker },
            { name: "PostgreSQL", Icon: IconPostgreSQL },
            { name: "GraphQL", Icon: IconGraphQL },
            { name: "Tailwind", Icon: IconTailwind },
          ].map((tech) => (
            <div
              key={tech.name}
              className="flex flex-col items-center gap-3 group"
            >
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
