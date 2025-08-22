import { OnboardingContext } from '@/context/OnboardingContext';
import { stepsJson } from '@/JSON';
import React, { useContext } from 'react';
import { Text, View } from 'react-native';

const StepTitle = () => {

    const context = useContext(OnboardingContext);
    if (!context) return null;


    const { state } = context;
    const currentStep = stepsJson[state.currentStep]
    
    return (
        <View className='flex flex-col items-center justify-between'>
            {/* Step Title */}
            <Text className="text-3xl font-bold text-primary">
                {currentStep.title}
            </Text>

            {/* Optional Step Description */}
            {currentStep.description && (
                <Text className="text-[#878787] text-center mt-2 leading-relaxed px-[15%]">
                    {currentStep.description}
                </Text>
            )}
        </View>
    )
}

export default StepTitle