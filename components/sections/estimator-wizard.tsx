"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Check, ChevronRight, ChevronLeft, Calculator, RefreshCcw } from "lucide-react";
import { cn } from "@/lib/utils";

const STEPS = [
    {
        id: "type",
        title: "Project Type",
        description: "What are we building today?",
        options: [
            { id: "web", label: "Web Application", cost: 2500 },
            { id: "mobile", label: "Mobile App", cost: 4000 },
            { id: "ecommerce", label: "E-commerce", cost: 3500 },
            { id: "landing", label: "Landing Page", cost: 800 },
        ],
    },
    {
        id: "features",
        title: "Key Features",
        description: "Select the features you need.",
        multi: true,
        options: [
            { id: "auth", label: "User Authentication", cost: 400 },
            { id: "payments", label: "Payment Integration", cost: 600 },
            { id: "cms", label: "CMS / Admin Panel", cost: 800 },
            { id: "ai", label: "AI Integration", cost: 1200 },
            { id: "analytics", label: "Analytics Dashboard", cost: 500 },
            { id: "chat", label: "Live Chat", cost: 300 },
        ],
    },
    {
        id: "timeline",
        title: "Timeline",
        description: "How fast do you need it?",
        options: [
            { id: "relaxed", label: "Relaxed (8+ weeks)", cost: 0 },
            { id: "standard", label: "Standard (4-8 weeks)", cost: 500 },
            { id: "urgent", label: "Urgent (< 4 weeks)", cost: 1000 },
        ],
    },
];

type SelectionItem = { id: string; cost: number };
type SelectionValue = SelectionItem | SelectionItem[];

export function EstimatorWizard() {
    const [currentStep, setCurrentStep] = useState(0);
    const [selections, setSelections] = useState<Record<string, SelectionValue>>({});
    const [showResult, setShowResult] = useState(false);

    const handleSelect = (stepId: string, optionId: string, isMulti: boolean, cost: number) => {
        setSelections((prev) => {
            if (isMulti) {
                const current = (prev[stepId] as SelectionItem[]) || [];
                const exists = current.find((item: SelectionItem) => item.id === optionId);
                if (exists) {
                    return { ...prev, [stepId]: current.filter((item: SelectionItem) => item.id !== optionId) };
                }
                return { ...prev, [stepId]: [...current, { id: optionId, cost }] };
            }
            return { ...prev, [stepId]: { id: optionId, cost } };
        });
    };

    const calculateTotal = () => {
        let total = 0;
        Object.values(selections).forEach((val: SelectionValue) => {
            if (Array.isArray(val)) {
                val.forEach((item) => (total += item.cost));
            } else {
                total += val.cost;
            }
        });
        return total;
    };

    const nextStep = () => {
        if (currentStep < STEPS.length - 1) {
            setCurrentStep((prev) => prev + 1);
        } else {
            setShowResult(true);
        }
    };

    const prevStep = () => {
        if (currentStep > 0) {
            setCurrentStep((prev) => prev - 1);
        }
    };

    const reset = () => {
        setSelections({});
        setCurrentStep(0);
        setShowResult(false);
    };

    const step = STEPS[currentStep];
    const isStepValid = step.multi ? true : !!selections[step.id];

    return (
        <div className="relative w-full max-w-2xl mx-auto">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-blue-600 rounded-2xl blur opacity-20" />
            <Card className="relative border-border shadow-2xl bg-card/80 backdrop-blur-xl">
                <CardHeader className="text-center pb-8 border-b border-white/5">
                    <CardTitle className="text-3xl md:text-4xl font-bold flex items-center justify-center gap-3">
                        <Calculator className="w-8 h-8 text-primary" />
                        Project Estimator
                    </CardTitle>
                    <CardDescription className="text-lg mt-2">Get a rough estimate for your dream project in seconds.</CardDescription>
                </CardHeader>
                <CardContent className="p-6 md:p-10">
                    <AnimatePresence mode="wait">
                        {!showResult ? (
                            <motion.div
                                key={step.id}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-8"
                            >
                                <div className="space-y-2 text-center">
                                    <h3 className="text-2xl font-semibold">{step.title}</h3>
                                    <p className="text-muted-foreground">{step.description}</p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {step.options.map((option) => {
                                        const isSelected = step.multi
                                            ? (selections[step.id] as SelectionItem[])?.some((item: SelectionItem) => item.id === option.id)
                                            : (selections[step.id] as SelectionItem)?.id === option.id;

                                        return (
                                            <div
                                                key={option.id}
                                                onClick={() => handleSelect(step.id, option.id, !!step.multi, option.cost)}
                                                className={cn(
                                                    "p-4 rounded-xl border cursor-pointer transition-all duration-300 flex items-center justify-between group relative overflow-hidden",
                                                    isSelected
                                                        ? "border-primary bg-primary/10 text-primary"
                                                        : "border-white/5 bg-white/5 hover:border-primary/50 hover:bg-white/10"
                                                )}
                                            >
                                                <span className="font-medium relative z-10">{option.label}</span>
                                                {isSelected && <Check className="w-5 h-5 relative z-10" />}
                                            </div>
                                        );
                                    })}
                                </div>

                                <div className="flex justify-between pt-8 border-t border-white/5">
                                    <Button variant="ghost" onClick={prevStep} disabled={currentStep === 0} className="hover:bg-white/5">
                                        <ChevronLeft className="mr-2 h-4 w-4" /> Back
                                    </Button>
                                    <div className="flex gap-2 items-center">
                                        {STEPS.map((_, i) => (
                                            <div
                                                key={i}
                                                className={cn(
                                                    "w-2.5 h-2.5 rounded-full transition-all duration-500",
                                                    i === currentStep ? "bg-primary w-8" : "bg-white/20"
                                                )}
                                            />
                                        ))}
                                    </div>
                                    <Button onClick={nextStep} disabled={!isStepValid} className="px-8">
                                        {currentStep === STEPS.length - 1 ? "Calculate" : "Next"} <ChevronRight className="ml-2 h-4 w-4" />
                                    </Button>
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="text-center space-y-8 py-8"
                            >
                                <div className="space-y-4">
                                    <h3 className="text-2xl font-semibold text-muted-foreground">Estimated Investment</h3>
                                    <div className="inline-block relative">
                                        <div className="absolute -inset-4 bg-primary/20 blur-xl rounded-full" />
                                        <div className="relative text-7xl md:text-8xl font-bold text-foreground tracking-tighter">
                                            ${calculateTotal().toLocaleString()}
                                        </div>
                                    </div>
                                    <p className="text-muted-foreground max-w-md mx-auto">
                                        *This is a ballpark estimate based on your inputs. Final scope and costs are determined after a detailed discovery phase.
                                    </p>
                                </div>

                                <div className="flex flex-col md:flex-row justify-center gap-4 pt-4">
                                    <Button variant="outline" onClick={reset} size="lg" className="border-white/10 hover:bg-white/5">
                                        <RefreshCcw className="mr-2 h-4 w-4" /> Start Over
                                    </Button>
                                    <Button size="lg" className="px-8" asChild>
                                        <a href="/contact">Book Strategy Call</a>
                                    </Button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </CardContent>
            </Card>
        </div>
    );
}
