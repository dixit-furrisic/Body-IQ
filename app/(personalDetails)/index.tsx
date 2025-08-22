import NavigationHeader from '@/components/NavigationHeader';
import NextButton from '@/components/NextButton';
import StepTitle from '@/components/StepTitle';
import { OnboardingContext } from '@/context/OnboardingContext';
import { stepsJson } from '@/JSON';
import React, { useContext } from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AgeSlide from './AgeSlide';
import GenderSelectorScreen from './GenderSlide';
import HeightMeasurementScreen from './HeightSlide';
import WeightMeasurementScreen from './WeightSlide';


const index = () => {
    const context = useContext(OnboardingContext);
    if (!context) return null;

    const { state, setAnswer } = context;
    const currentStep = stepsJson[state.currentStep];

    // Render the correct component based on step type
    const renderStep = () => {
        switch (currentStep.id) {
            case 'age':
                return <AgeSlide config={currentStep} state={state} onChange={(value: any) => setAnswer(currentStep.id, value)} />;
            case 'gender':
                return <GenderSelectorScreen config={currentStep} onChange={(value: any) => setAnswer(currentStep.id, value)} />;
            case 'height':
                return <HeightMeasurementScreen config={currentStep} onChange={(value: any) => setAnswer(currentStep.id, value)} />;
            case 'weight':
                return <WeightMeasurementScreen config={currentStep} onChange={(value: any) => setAnswer(currentStep.id, value)} />;
            // case 'goal':
            //     return <GoalSlide config={currentStep} onChange={value => setAnswer(currentStep.id, value)} />;
            // case 'training':
            //     return <TraningTypeSlide config={currentStep} onChange={value => setAnswer(currentStep.id, value)} />;

            default:
                return null;
        }
    };
    return (
        <SafeAreaView className='flex-1'>
            <View className='flex-1 p-4'>
                <NavigationHeader />
                <StepTitle />
                <View className="flex-1 justify-center">
                    {renderStep()}
                </View>
                <NextButton />
            </View>
        </SafeAreaView>
    )
};

export default index