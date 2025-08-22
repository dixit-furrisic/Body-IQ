export interface OnboardingState {
  currentStep: number;
  totalSteps: number;
  answers: { [key: string]: any }; // store user selections
}

export interface OnboardingActions {
  nextStep: () => void;
  prevStep: () => void;
  setAnswer: (stepId: string, value: any) => void;
  goToStep: (step: number) => void;
}
