import { ICONS } from '@/assets/icons';
import { PrivacyModal } from '@/components/PrivacyPolicyModel';
import TextField from '@/components/TextField';
import { Ionicons } from '@expo/vector-icons';
import { yupResolver } from '@hookform/resolvers/yup';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { ActivityIndicator, KeyboardAvoidingView, Platform, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RegisterValidations } from '../../validations';



const registerScreen = () => {
    const [selected, setSelected] = useState(true)
    const [showPrivacyModal, setShowPrivacyModal] = useState(false);
    const { control, handleSubmit, formState: { errors, isValid, isSubmitting } }: any = useForm({
        resolver: yupResolver(RegisterValidations),
    });

    const onSubmit = (data: any) => {
        console.log(data);
        // Handle registration logic here
    };

    const handleAgree = () => {
        console.log('User agreed to privacy policy');
        setShowPrivacyModal(false);
        // Handle agreement logic here
    };

    return (
        <>
            <SafeAreaView className="flex-1 bg-white">


                <KeyboardAvoidingView className='flex-1' behavior={Platform.OS === "ios" ? "padding" : undefined} keyboardVerticalOffset={100}>

                    <View className='flex-1 p-6 pt-4'>
                        <View className="flex flex-col">
                            <Text className="text-3xl font-semibold text-black mb-2">Create Account</Text>
                            <Text className="text-gray-500 mb-6 text-base">
                                Fill in your details to create a new account.
                            </Text>
                        </View>

                        {/* Full Name */}
                        <Controller
                            control={control}
                            name="fullName"
                            render={({ field: { onChange, onBlur, value } }) => (
                                <TextField
                                    label="Full Name"
                                    placeholder="Enter your full name"
                                    icon={ICONS.user}
                                    value={value}
                                    onBlur={onBlur}
                                    onChangeText={onChange}
                                    error={errors.fullName?.message}
                                />
                            )}
                        />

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

                        {/* Phone Number */}
                        <Controller
                            control={control}
                            name="phone"
                            render={({ field: { onChange, onBlur, value } }) => (
                                <TextField
                                    label="Phone Number"
                                    placeholder="Enter your phone number"
                                    icon={ICONS.call}
                                    value={value}
                                    onBlur={onBlur}
                                    onChangeText={onChange}
                                    error={errors.phone?.message}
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

                        {/* Confirm Password */}
                        <Controller
                            control={control}
                            name="confirmPassword"
                            render={({ field: { onChange, onBlur, value } }) => (
                                <TextField
                                    label="Confirm Password"
                                    placeholder="Re-enter your password"
                                    icon={ICONS.lock}
                                    value={value}
                                    onBlur={onBlur}
                                    onChangeText={onChange}
                                    isPassword
                                    passwordIcon={{ open: ICONS.eopen, closed: ICONS.eclose }}
                                    error={errors.confirmPassword?.message}
                                />
                            )}
                        />

                        {/* Terms and Conditions */}
                        <View className="flex-row items-center mb-6 mt-2 ml-2">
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
                                <View style={{ flexDirection: "row", flexWrap: "wrap", alignItems: "center" }}>
                                    <Text style={{ color: "#878787" }}>I Agree to all the </Text>

                                    <TouchableOpacity onPress={() => setShowPrivacyModal(true)}>
                                        <Text style={{ color: "primary", textDecorationLine: "underline" }}>T&C</Text>
                                    </TouchableOpacity>

                                    <Text style={{ color: "#878787" }}> and </Text>

                                    <TouchableOpacity onPress={() => setShowPrivacyModal(true)}>
                                        <Text style={{ color: "primary", textDecorationLine: "underline" }}>Privacy Policies</Text>
                                    </TouchableOpacity>
                                </View>
                            </TouchableOpacity>
                        </View>
                        {/* Register Button */}
                        <TouchableOpacity
                            className={`${isValid ? "bg-primary" : "bg-[#D0D0D0]"} rounded-full py-4 items-center `}
                            disabled={!isValid || isSubmitting}
                            onPress={handleSubmit}
                        >
                            {isSubmitting ? (
                                <ActivityIndicator color="white" />
                            ) : (
                                <Text className={`font-bold text-lg ${isValid ? "text-white" : "text-gray-500"}`}>
                                    REGISTER
                                </Text>
                            )}
                        </TouchableOpacity>

                        {/* Login link */}
                        <View className="flex-row justify-center mt-auto">
                            <Text className="text-gray-500 ">
                                Don’t have an account?{" "}
                            </Text>
                            <TouchableOpacity
                                onPress={() => router.push('/(auth)')}
                            >
                                <Text className="text-primary  font-semibold">
                                    Login
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </KeyboardAvoidingView>

                <PrivacyModal
                    visible={showPrivacyModal}
                    onClose={() => setShowPrivacyModal(false)}
                    onAgree={handleAgree}
                />
            </SafeAreaView >


        </>
    )
}

export default registerScreen
