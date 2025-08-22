import { OnboardingContext } from '@/context/OnboardingContext';
import { Ionicons } from '@expo/vector-icons';
import React, { useContext } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

const NavigationHeader = () => {
    const context = useContext(OnboardingContext);
    if (!context) return null;

    const { state, nextStep, prevStep } = context;
    const isLastStep = state.currentStep === state.totalSteps - 1;

    const handleStart = () => {
        console.log("All answers:", state.answers);
    };

    return (
        <View className='flex flex-row items-center justify-between mb-5'>
            {/* Left: Previous Step Arrow */}
            <TouchableOpacity
                onPress={prevStep}
                disabled={state.currentStep === 0}
                className={`w-12 h-12 rounded-full items-center justify-center border border-gray-400`}
            >
                <Ionicons name="chevron-back" size={24} color={'primary'} className='mr-[2px]' />
            </TouchableOpacity>


            {/* Middle: Step Indicators */}
            <View className="flex-row items-center">
                {Array.from({ length: state.totalSteps }).map((_, index) => (
                    <View
                        key={index}
                        className={`${index <= state.currentStep ? 'bg-primary' : 'bg-gray-300'} w-6 h-2 rounded-full mx-1 `}
                    />
                ))}
            </View>

            {/* Right: Page Info + Next/Start */}
            <View className='flex flex-row p-3 px-4 bg-[#E6E6E6] rounded-full font-montserrat'>
                <Text className='text-primary font-extrabold ' >0{state.currentStep + 1}/</Text>
                <Text>{'0' + state.totalSteps}</Text>
            </View>


        </View>
    );
}

export default NavigationHeader