import { EstimatorWizard } from "@/components/sections/estimator-wizard";
import { Section } from "@/components/ui/section";

export default function EstimatorPage() {
    return (
        <main className="pt-24 min-h-screen">
            <Section className="text-center space-y-4">
                <h1 className="text-5xl md:text-7xl font-bold tracking-tighter">Project Estimator</h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                    Get a quick ballpark figure for your next big idea.
                </p>
            </Section>
            <Section>
                <EstimatorWizard />
            </Section>
        </main>
    );
}
