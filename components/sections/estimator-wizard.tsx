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
        <Card className="w-full max-w-2xl mx-auto border-primary/20 shadow-2xl bg-card/50 backdrop-blur-xl">
            <CardHeader className="text-center">
                <CardTitle className="text-3xl font-bold flex items-center justify-center gap-2">
                    <Calculator className="w-8 h-8 text-primary" /> Project Estimator
                </CardTitle>
                <CardDescription>Get a rough estimate for your dream project in seconds.</CardDescription>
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
                                                "p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 flex items-center justify-between group hover:border-primary/50",
                                                isSelected
                                                    ? "border-primary bg-primary/10"
                                                    : "border-border bg-background/50"
                                            )}
                                        >
                                            <span className="font-medium">{option.label}</span>
                                            {isSelected && <Check className="w-5 h-5 text-primary" />}
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="flex justify-between pt-4">
                                <Button variant="ghost" onClick={prevStep} disabled={currentStep === 0}>
                                    <ChevronLeft className="mr-2 h-4 w-4" /> Back
                                </Button>
                                <div className="flex gap-1 items-center">
                                    {STEPS.map((_, i) => (
                                        <div
                                            key={i}
                                            className={cn(
                                                "w-2 h-2 rounded-full transition-colors",
                                                i === currentStep ? "bg-primary" : "bg-muted"
                                            )}
                                        />
                                    ))}
                                </div>
                                <Button onClick={nextStep} disabled={!isStepValid}>
                                    {currentStep === STEPS.length - 1 ? "Calculate" : "Next"} <ChevronRight className="ml-2 h-4 w-4" />
                                </Button>
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="text-center space-y-8"
                        >
                            <div className="space-y-2">
                                <h3 className="text-2xl font-semibold">Estimated Cost</h3>
                                <div className="text-6xl font-bold text-primary tracking-tighter">
                                    ${calculateTotal().toLocaleString()}
                                </div>
                                <p className="text-muted-foreground">
                                    *This is a rough estimate. Final cost may vary based on specific requirements.
                                </p>
                            </div>

                            <div className="flex justify-center gap-4">
                                <Button variant="outline" onClick={reset}>
                                    <RefreshCcw className="mr-2 h-4 w-4" /> Start Over
                                </Button>
                                <Button size="lg" asChild>
                                    <a href="/contact">Get Official Quote</a>
                                </Button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </CardContent>
        </Card>
    );
}
