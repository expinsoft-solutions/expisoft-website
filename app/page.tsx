import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Services } from "@/components/sections/services";
import { ProcessBeam } from "@/components/sections/process-beam";
import { PortfolioStack } from "@/components/sections/portfolio-stack";
import { Testimonials } from "@/components/sections/testimonials";
import { Contact } from "@/components/sections/contact";
import { LogoTicker } from "@/components/sections/logo-ticker";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <Hero />
      <About />
      <Services />
      <ProcessBeam />
      <PortfolioStack />
      <Testimonials />
      <Contact />
    </main>
  );
}
