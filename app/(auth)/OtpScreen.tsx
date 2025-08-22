import { ICONS } from '@/assets/icons'
import OtpInput from '@/components/OtpInput'
import { router } from 'expo-router'
import React, { useState } from 'react'
import { ActivityIndicator, Image, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const OtpScreen = () => {
    const [otp, setOtp] = useState(['']);
    const isActive = true
    const handleVerifyOtp = () => {
        router.push("/(auth)/ResetPassword")
    }
    return (
        <SafeAreaView className="flex-1 bg-white">
            <View className='flex-1 p-6 pt-4'>

                {/* HEADER */}
                <View className="flex flex-col">
                    <Text className="text-3xl font-semibold text-black mb-2">Forgot Password</Text>
                    <Text className="text-gray-500 mb-6 text-base">
                        A Verification Code Has Been Sent On XXX98.{'\n'} Enter the code Below.
                    </Text>
                </View>

                {/* OTP INPUT */}
                <OtpInput value={otp} onChange={setOtp} length={6} />
                <View className='flex flex-row justify-between py-6'>
                    {/* TIMER */}
                    <View className='w-auto flex flex-row items-center'>
                        <Image source={ICONS.clock} />
                        <Text className='text-[#878787] ml-2'>00:30 sec</Text>
                    </View>
                    {/* RESEND OTP */}
                    <TouchableOpacity >
                        <Text className='text-primary font-bold' style={{ textDecorationLine: "underline" }}>Resend OTP</Text>
                    </TouchableOpacity>


                </View>
                {/* VERIFY BUTTON */}
                <TouchableOpacity
                    className={`${isActive ? "bg-primary text-white" : "bg-[#D0D0D0]"} rounded-full py-4 items-center mt-1`}
                    disabled={!isActive}
                    onPress={handleVerifyOtp}
                >
                    {true ?
                        (<Text className=" font-bold text-white">VERIFY</Text>)
                        : (
                            <ActivityIndicator color={'white'}></ActivityIndicator>
                        )
                    }
                </TouchableOpacity>

            </View>
        </SafeAreaView>
    )
}

export default OtpScreen