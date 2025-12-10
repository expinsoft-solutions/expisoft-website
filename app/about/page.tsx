import { About as AboutSection } from "@/components/sections/about";
import { Section } from "@/components/ui/section";

export default function AboutPage() {
    return (
        <main className="pt-24">
            <AboutSection />
            <Section className="bg-muted/20">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
                    <div>
                        <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                            To empower businesses with transformative digital solutions that drive growth, efficiency, and competitive advantage. We believe in the power of technology to solve complex problems and create meaningful impact.
                        </p>
                    </div>
                    <div className="relative h-[300px] rounded-2xl overflow-hidden group">
                        <div className="absolute inset-0 bg-blue-500/10 z-10 group-hover:bg-transparent transition-colors duration-500" />
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop"
                            alt="Team discussing mission"
                            className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                        />
                    </div>
                </div>

                <div className="space-y-12">
                    <div className="text-center max-w-3xl mx-auto">
                        <h2 className="text-3xl font-bold mb-4">Our Core Values</h2>
                        <p className="text-lg text-muted-foreground">
                            The principles that guide every decision we make and every line of code we write.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            { title: "Innovation", desc: "Pushing boundaries to find better solutions." },
                            { title: "Integrity", desc: "Honest, transparent, and ethical in all we do." },
                            { title: "Excellence", desc: "Delivering nothing short of world-class quality." },
                        ].map((value, i) => (
                            <div key={i} className="p-6 rounded-xl bg-background border border-border hover:border-primary/50 transition-colors">
                                <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                                <p className="text-muted-foreground">{value.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </Section>
        </main>
    );
}
