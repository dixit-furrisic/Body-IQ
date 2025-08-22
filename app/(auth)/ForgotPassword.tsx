import { ICONS } from '@/assets/icons'
import TextField from '@/components/TextField'
import { router } from 'expo-router'
import React, { useState } from 'react'
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const ForgotPassword = () => {
    const [emailError, setEmailError] = useState('')
    const [email, setEmail] = useState('')
    const isActive = email.trim() !== "";
    const validate = () => {
        let valid = true;

        // Reset errors
        setEmailError("");

        // Email validation
        if (!email) {
            setEmailError("Email is required");
            valid = false;
        } else if (!/^\S+@\S+\.\S+$/.test(email)) {
            setEmailError("Enter a valid email");
            valid = false;
        }

        return valid;
    };

    const handleGetOtp = () => {
        // if (validate()) {
        //     Alert.alert("Success", "Login successful!");
        //     // Call your login API here
        // }

        router.push("/(auth)/OtpScreen")
    };



    return (
        <SafeAreaView className="flex-1 bg-white">
            <View className='flex-1 p-6 pt-4'>
                {/* HEADER */}
                <View className="flex flex-col">
                    <Text className="text-3xl font-semibold text-black mb-2">Forgot Password</Text>
                    <Text className="text-gray-500 mb-6 text-base">
                        Enter your email address/phone and we will{'\n'} send you a reset instructions.
                    </Text>
                </View>

                {/* BODY */}
                <View className='flex flex-col bg-white '>
                    {/* Email */}
                    <TextField
                        label="Email"
                        placeholder="Enter email"
                        icon={ICONS.email}
                        onChangeText={(text) => {
                            setEmail(text);
                            if (!text) {
                                setEmailError("Email is required");
                            } else if (!/^\S+@\S+\.\S+$/.test(text)) {
                                setEmailError("Enter a valid email");
                            } else {
                                setEmailError("");
                            }
                        }}
                        error={emailError}
                    />
                    {/* OTP Button */}
                    <TouchableOpacity
                        className={`${isActive ? "bg-primary text-white" : "bg-[#D0D0D0]"} rounded-full py-4 items-center mb-4`}
                        disabled={!isActive}
                        onPress={handleGetOtp}
                    >
                        {true ?
                            (<Text className=" font-bold text-white">GET OTP</Text>)
                            : (
                                <ActivityIndicator color={'white'}></ActivityIndicator>
                            )
                        }
                    </TouchableOpacity>

                </View>
            </View>
        </SafeAreaView>
    )
}

export default ForgotPassword