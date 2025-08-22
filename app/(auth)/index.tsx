import { ICONS } from '@/assets/icons';
import { IMAGES } from '@/assets/images';
import SocialSignInButton from '@/components/SocialSignInButton';
import TextField from '@/components/TextField';
import { LoginValidations } from '@/validations';
import { Ionicons } from '@expo/vector-icons';
import { yupResolver } from '@hookform/resolvers/yup';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { ActivityIndicator, KeyboardAvoidingView, Platform, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const index = () => {

    const [selected, setSelected] = useState(true)



const { control, handleSubmit, formState: { errors, isValid, isSubmitting } }: any = useForm({
        resolver: yupResolver(LoginValidations),
    });



    return (
        <SafeAreaView className="flex-1" edges={["top"]}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                className='flex-1'
            >
                <View className='flex-1 bg-white p-6 pt-4'>
                    {/* Header */}
                    <View className="flex flex-col">
                        <Text className="text-3xl font-semibold  text-black mb-2">
                            Login to
                        </Text>
                        <Text className="text-3xl d mb-2">
                            <Text className="text-black font-semibold">Body</Text>
                            <Text className="text-primary font-extrabold">IQ</Text>
                        </Text>
                    </View>
                    <Text className="text-[#878787] mb-6 text-base font-medium">
                        Welcome back! Log in with the data that you entered during registration.
                    </Text>

                    <View className='mb-1'>
                        {/* Email */}
                        <Controller
                            control={control}
                            name="email"
                            render={({ field: { onChange, onBlur, value } }) => (
                                <TextField
                                    label="Email"
                                    placeholder="Enter your email"
                                    icon={ICONS.email}
                                    value={value}
                                    onBlur={onBlur}
                                    onChangeText={onChange}
                                    error={errors.email?.message}
                                />
                            )}
                        />


                        {/* Password */}
                        <Controller
                            control={control}
                            name="password"
                            render={({ field: { onChange, onBlur, value } }) => (
                                <TextField
                                    label="Password"
                                    placeholder="Enter your password"
                                    icon={ICONS.lock}
                                    value={value}
                                    onBlur={onBlur}
                                    onChangeText={onChange}
                                    isPassword
                                    passwordIcon={{ open: ICONS.eopen, closed: ICONS.eclose }}
                                    error={errors.password?.message}
                                />
                            )}
                        />
                    </View>

                    {/* Remember me + Forgot password */}
                    <View className="flex-row justify-between items-center mb-6">
                        <View className="flex-row items-center">
                            <TouchableOpacity
                                onPress={() => setSelected(!selected)}
                                className="flex-row items-center"
                                activeOpacity={0.8}
                            >
                                <TouchableOpacity
                                    onPress={() => setSelected(!selected)}
                                    className="flex-row items-center"
                                    activeOpacity={0.8}
                                >
                                    <View
                                        className={`w-6 h-6 rounded-full mr-2 justify-center items-center ${selected ? "bg-primary" : "border border-fieldBorder"
                                            }`}
                                    >
                                        {selected && <Ionicons name="checkmark" size={16} color="white" />}
                                    </View>
                                </TouchableOpacity>
                                <Text className="text-[#878787]">Remember me</Text>
                            </TouchableOpacity>
                            {/* <Text className=" text-gray-500">Remember me</Text> */}
                        </View>
                        <TouchableOpacity onPress={() => router.push('/(auth)/ForgotPassword')} >
                            <Text className=" text-primary font-semibold">
                                Forgot your password?
                            </Text>
                        </TouchableOpacity>
                    </View>

                    {/* Login Button */}
                    <TouchableOpacity
                        className={`${isValid ? "bg-primary" : "bg-[#D0D0D0]"} rounded-full py-4 mb-4 items-center `}
                        disabled={!isValid || isSubmitting}
                        onPress={handleSubmit}
                    >
                        {isSubmitting ? (
                            <ActivityIndicator color="white" />
                        ) : (
                            <Text className={`font-bold text-lg ${isValid ? "text-white" : "text-gray-500"}`}>
                                LOGIN
                            </Text>
                        )}
                    </TouchableOpacity>

                    {/* OR separator */}
                    <View className="flex-row items-center justify-center mb-4">
                        <View className="w-[28%] h-px bg-gray-300" />
                        <Text className="px-2 text-gray-400 ">OR</Text>
                        <View className="w-[28%] h-px bg-gray-300" />
                    </View>

                    {/* Social Login Buttons */}
                    <View className='flex flex-col gap-5'>
                        <SocialSignInButton
                            text="Login with Email"
                            image={IMAGES.gmail}
                            onPress={() => console.log("Login button pressed")}

                        />

                        <SocialSignInButton
                            text="Login with Apple"
                            image={IMAGES.apple}
                            onPress={() => console.log("Login button pressed")}
                        />

                        <SocialSignInButton
                            text="Login with Google"
                            image={IMAGES.google}
                            onPress={() => console.log("Login button pressed")}
                        />
                    </View>


                    {/* Register link */}
                    <View className="flex-row justify-center mt-auto">
                        <Text className="text-gray-500 ">
                            Don’t have an account?{" "}
                        </Text>
                        <TouchableOpacity
                            onPress={() => router.push('/(auth)/registerScreen')}
                        >
                            <Text className="text-primary  font-semibold">
                                Register
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView >
    );
}

export default index