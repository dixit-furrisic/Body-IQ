import { Stack, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { SafeAreaView } from 'react-native';

const AuthLayout = () => {
    const router = useRouter()

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#000' }}>
            <StatusBar style='dark' />
            <Stack screenOptions={{ headerShown: false }}>
                <Stack.Screen name="(auth)" />
            </Stack>
        </SafeAreaView>
    );
};

export default AuthLayout;