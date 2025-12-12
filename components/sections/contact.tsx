"use client";

import * as React from "react";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Phone, MapPin, Send, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
// import { sendEmail } from "@/app/actions/send-email"; // Removed for static export
import { motion } from "framer-motion";

const formSchema = z.object({
    firstName: z.string().min(2, "First name is required"),
    lastName: z.string().min(2, "Last name is required"),
    email: z.string().email("Invalid email address"),
    message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormData = z.infer<typeof formSchema>;

export function Contact() {
    const [isSuccess, setIsSuccess] = React.useState(false);
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<FormData>({
        resolver: zodResolver(formSchema),
    });

    const onSubmit = async (data: FormData) => {
        try {
            // For static export, we'll use a simple form submission
            // You can replace this with Formspree, Netlify Forms, or a custom backend
            const formData = new FormData();
            Object.entries(data).forEach(([key, value]) => formData.append(key, value));

            // Option 1: Submit to Formspree (recommended for static sites)
            // Replace 'your-form-id' with your actual Formspree form ID
            // Sign up at https://formspree.io/ for free form handling
            const response = await fetch('https://formspree.io/f/your-form-id', {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                setIsSuccess(true);
                reset();
                setTimeout(() => setIsSuccess(false), 5000);
            } else {
                throw new Error('Form submission failed');
            }

            // Option 2: Alternative - show contact info instead
            // alert("Thanks for your message! We'll get back to you at contact@expinsoft.com");

        } catch (error) {
            console.error('Form submission error:', error);
            alert("Something went wrong. Please try again or contact us directly at contact@expinsoft.com");
        }
    };

    return (
        <Section id="contact" className="relative overflow-hidden py-24">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="space-y-8"
                >
                    <div>
                        <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/60">
                            Let&apos;s Build Something <br /> Amazing Together
                        </h2>
                        <p className="text-lg text-muted-foreground leading-relaxed max-w-md">
                            Ready to transform your digital presence? We are here to help you turn your vision into reality.
                        </p>
                    </div>

                    <div className="space-y-8">
                        <div className="bg-card/30 border border-white/5 rounded-3xl p-2 relative overflow-hidden group">
                            {/* Map Placeholder */}
                            <div className="relative aspect-[2/1] bg-white/5 rounded-2xl overflow-hidden mb-6">
                                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=800&q=80')] bg-cover bg-center opacity-40 grayscale group-hover:grayscale-0 transition-all duration-700" />
                                <div className="absolute inset-0 bg-blue-500/10 mix-blend-overlay" />

                                {/* Pin */}
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                                    <div className="relative">
                                        <div className="w-4 h-4 bg-primary rounded-full relative z-10 animate-ping absolute inset-0" />
                                        <div className="w-4 h-4 bg-primary rounded-full relative z-20 border-2 border-white" />
                                    </div>
                                </div>
                            </div>

                            <div className="grid gap-6 px-4 pb-4">
                                {[
                                    { icon: Mail, label: "Email Us", value: "contact@expinsoft.com" },
                                    { icon: Phone, label: "Call Us", value: "+1 (672) 762-9305" },
                                    { icon: MapPin, label: "Visit Us", value: "1462 Moore Place, Coquitlam, BC" },
                                ].map((item, index) => (
                                    <div key={index} className="flex items-center gap-4 group/item">
                                        <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover/item:bg-primary group-hover/item:text-white transition-all duration-300">
                                            <item.icon className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <div className="text-sm text-muted-foreground">{item.label}</div>
                                            <div className="font-medium text-foreground">{item.value}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>


                    {/* <div className="pt-8 border-t border-border/50">
                        <h3 className="text-lg font-semibold mb-4">Connect with us</h3>
                        <div className="flex gap-4">
                            {["Twitter", "LinkedIn", "GitHub", "Instagram"].map((social) => (
                                <a
                                    key={social}
                                    href="#"
                                    className="px-4 py-2 rounded-full bg-secondary/10 hover:bg-primary/20 hover:text-primary transition-all text-sm font-medium border border-transparent hover:border-primary/20"
                                >
                                    {social}
                                </a>
                            ))}
                        </div>
                    </div> */}
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <Card className="border-border/50 bg-card/60 backdrop-blur-xl shadow-2xl overflow-hidden relative">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
                        <CardHeader className="relative z-10">
                            <CardTitle className="text-2xl text-card-foreground">Send a Message</CardTitle>
                            <CardDescription>We usually respond within 24 hours.</CardDescription>
                        </CardHeader>
                        <CardContent className="relative z-10">
                            {isSuccess ? (
                                <div className="flex flex-col items-center justify-center py-12 text-center space-y-4 animate-in fade-in zoom-in duration-300">
                                    <div className="h-20 w-20 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mb-4">
                                        <Send className="h-10 w-10" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-white">Message Sent!</h3>
                                    <p className="text-muted-foreground max-w-xs mx-auto">Thank you for reaching out. We&apos;ll get back to you shortly.</p>
                                    <Button onClick={() => setIsSuccess(false)} variant="outline" className="mt-6 border-white/10 hover:bg-white/5">Send Another</Button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                                    <div className="grid grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label htmlFor="firstName" className="text-sm font-medium text-muted-foreground ml-1">First Name</label>
                                            <Input
                                                id="firstName"
                                                {...register("firstName")}
                                                placeholder="John"
                                                className="bg-background/50 border-input focus:border-primary focus:bg-background/80 transition-all h-12"
                                            />
                                            {errors.firstName && <p className="text-xs text-red-500 ml-1">{errors.firstName.message}</p>}
                                        </div>
                                        <div className="space-y-2">
                                            <label htmlFor="lastName" className="text-sm font-medium text-muted-foreground ml-1">Last Name</label>
                                            <Input
                                                id="lastName"
                                                {...register("lastName")}
                                                placeholder="Doe"
                                                className="bg-background/50 border-input focus:border-primary focus:bg-background/80 transition-all h-12"
                                            />
                                            {errors.lastName && <p className="text-xs text-red-500 ml-1">{errors.lastName.message}</p>}
                                        </div>
                                        <div className="space-y-2">
                                            <label htmlFor="lastName" className="text-sm font-medium text-muted-foreground ml-1">Last Name</label>
                                            <Input
                                                id="lastName"
                                                {...register("lastName")}
                                                placeholder="Doe"
                                                className="bg-background/50 border-input focus:border-primary focus:bg-background/80 transition-all h-12"
                                            />
                                            {errors.lastName && <p className="text-xs text-red-500 ml-1">{errors.lastName.message}</p>}
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="email" className="text-sm font-medium text-muted-foreground ml-1">Email</label>
                                        <Input
                                            id="email"
                                            type="email"
                                            {...register("email")}
                                            placeholder="john@example.com"
                                            className="bg-background/50 border-input focus:border-primary focus:bg-background/80 transition-all h-12"
                                        />
                                        {errors.email && <p className="text-xs text-red-500 ml-1">{errors.email.message}</p>}
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="message" className="text-sm font-medium text-muted-foreground ml-1">Message</label>
                                        <Textarea
                                            id="message"
                                            {...register("message")}
                                            placeholder="Tell us about your project..."
                                            className="min-h-[150px] bg-background/50 border-input focus:border-primary focus:bg-background/80 transition-all resize-none"
                                        />
                                        {errors.message && <p className="text-xs text-red-500 ml-1">{errors.message.message}</p>}
                                    </div>
                                    <Button type="submit" className="w-full h-12 text-lg font-medium shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all hover:scale-[1.02]" disabled={isSubmitting}>
                                        {isSubmitting ? (
                                            <>
                                                <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Sending...
                                            </>
                                        ) : (
                                            <>
                                                Send Message <Send className="ml-2 h-5 w-5" />
                                            </>
                                        )}
                                    </Button>
                                </form>
                            )}
                        </CardContent>
                    </Card>
                </motion.div>
            </div >
        </Section >
    );
}
