import { OnboardingContext } from '@/context/OnboardingContext';
import React, { useContext } from 'react';
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native';

const NextButton = () => {
    const context = useContext(OnboardingContext);
    if (!context) return null;

    const { state, nextStep, prevStep } = context;
    const handleNextStep = () => {
        nextStep()
    }
    return (
        <View className='mt-auto'>
            <TouchableOpacity
                className={`bg-primary text-white rounded-full py-4 items-center mb-2`}
                // disabled={!isActive}
                onPress={handleNextStep}
            >
                {true ?
                    (<Text className=" font-bold text-white">NEXT</Text>)
                    : (
                        <ActivityIndicator color={'white'}></ActivityIndicator>
                    )
                }
            </TouchableOpacity>
        </View>
    )
}

export default NextButton