import { OnboardingProvider } from '@/context/OnboardingContext'
import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import React from 'react'
import { SafeAreaProvider } from 'react-native-safe-area-context'

const OnBoardingLayout = ({ children }: any) => {
    return (
        <OnboardingProvider>
            <SafeAreaProvider>
                <StatusBar  style='dark' />
                <Stack screenOptions={{ headerShown: false }}>                    
                    {children}
                </Stack>
            </SafeAreaProvider>
        </OnboardingProvider>
    )
}

export default OnBoardingLayout