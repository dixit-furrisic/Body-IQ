// OnboardingContext.tsx
import { stepsJson } from "@/JSON";
import React, { createContext, ReactNode, useState } from "react";

// ----------------- Types -----------------
interface OnboardingState {
    currentStep: number;
    totalSteps: number;
    answers: { [key: string]: any };
}

interface OnboardingContextType {
    state: OnboardingState;
    nextStep: () => void;
    prevStep: () => void;
    setAnswer: (stepId: string, value: any) => void;
    goToStep: (step: number) => void;
}

// ----------------- Context -----------------
export const OnboardingContext = createContext<OnboardingContextType | undefined>(undefined);

// ----------------- Provider -----------------
export const OnboardingProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, setState] = useState<OnboardingState>({
        currentStep: 0,
        totalSteps: stepsJson.length,
        answers: {}
    });

    // console.log("state :", state);


    const nextStep = () =>
        setState(s => ({ ...s, currentStep: Math.min(s.currentStep + 1, s.totalSteps - 1) }));
    const prevStep = () =>
        setState(s => ({ ...s, currentStep: Math.max(s.currentStep - 1, 0) }));
    const setAnswer = (stepId: string, value: any) =>
        setState(s => ({ ...s, answers: { ...s.answers, [stepId]: value } }));
    const goToStep = (step: number) => setState(s => ({ ...s, currentStep: step }));

    return (
        <OnboardingContext.Provider value={{ state, nextStep, prevStep, setAnswer, goToStep }}>
            {children}
        </OnboardingContext.Provider>
    );
};
