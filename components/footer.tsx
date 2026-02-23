"use client";

import Link from "next/link";
import { Logo } from "@/components/logo";
import { NAV_LINKS } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { ArrowRight, Facebook, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-background pt-16 md:pt-24 pb-12 overflow-hidden">
      {/* Massive Glow Effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[800px] h-[400px] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Big CTA Section */}
        <div className="text-center max-w-4xl mx-auto mb-12 md:mb-16">
          <h2 className="text-3xl md:text-5xl lg:text-7xl font-bold tracking-tighter mb-8 bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/60">
            Ready to scale your vision?
          </h2>
          <Button
            size="lg"
            className="h-12 md:h-16 px-8 md:px-10 rounded-full text-lg md:text-xl bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_40px_rgba(59,130,246,0.3)] transition-all hover:scale-105"
            asChild
          >
            <Link href="/contact">
              Start Your Project{" "}
              <ArrowRight className="ml-2 h-5 w-5 md:h-6 md:w-6" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 border-t border-border pt-12 md:pt-16 text-left">
          <div className="col-span-2 md:col-span-1 space-y-6">
            <Link href="/" className="inline-block">
              <Logo showTagline={false} />
            </Link>
            <p className="text-muted-foreground leading-relaxed max-w-xs">
              Premier Digital Transformation Agency.
              <br />
              Engineering the future of enterprise software.
            </p>
            <div className="flex gap-4">
              {[
                {
                  icon: Facebook,
                  href: "https://www.facebook.com/people/Expinsoft/61585983726623/",
                  label: "Facebook",
                },
                {
                  icon: Linkedin,
                  href: "https://ca.linkedin.com/company/expinsoft",
                  label: "LinkedIn",
                },
              ].map((social, i) => (
                <Link
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-colors cursor-pointer"
                >
                  <social.icon className="h-5 w-5" />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-6 text-lg">Platform</h4>
            <ul className="space-y-4">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-6 text-lg">Company</h4>
            <ul className="space-y-4">
              <li>
                <Link
                  href="/about"
                  className="text-muted-foreground hover:text-primary"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/careers"
                  className="text-muted-foreground hover:text-primary"
                >
                  Careers
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-muted-foreground hover:text-primary"
                >
                  Insights
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-2 md:col-span-1">
            <h4 className="font-semibold mb-6 text-lg">Contact</h4>
            <p className="text-muted-foreground mb-4">
              Vancouver, BC
              <br />
              Canada
            </p>
            <a
              href="mailto:contact@expinsoft.com"
              className="text-lg font-medium text-foreground block hover:text-primary transition-colors"
            >
              contact@expinsoft.com
            </a>
            <a
              href="https://wa.me/12368872256"
              target="_blank"
              rel="noopener noreferrer"
              className="text-lg font-medium text-foreground mt-2 block hover:text-primary transition-colors"
            >
              +1 (236) 887-2256
            </a>
          </div>
        </div>

        <div className="mt-12 md:mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} EXPINSOFT. All rights reserved.</p>
          <div className="flex gap-8">
            <Link href="#" className="hover:text-primary">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-primary">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
