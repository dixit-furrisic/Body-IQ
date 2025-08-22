import { ICONS } from '@/assets/icons'
import TextField from '@/components/TextField'
import { yupResolver } from '@hookform/resolvers/yup'
import React, { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { confirmPasswordValidation } from '../../validations'

const ResetPassword = () => {

    const [selected, setSelected] = useState(true)
    const [showPrivacyModal, setShowPrivacyModal] = useState(false);
    const { control, handleSubmit, formState: { errors, isValid, isSubmitting } }: any = useForm({
        resolver: yupResolver(confirmPasswordValidation),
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
        <SafeAreaView className="flex-1 bg-white">
            <View className='flex-1 p-6 pt-4'>

                {/* HEADER */}
                <View className="flex flex-col">
                    <Text className="text-3xl font-semibold text-black mb-2">Forgot Password</Text>
                    <Text className="text-gray-500 mb-6 text-base">
                        This will change the password for the email{'\n'} kenzi.lawson@example.com
                    </Text>
                </View>

                {/* PASSWORD && CONFIRM PASSWORD */}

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

                <TouchableOpacity
                    className={`${isValid ? "bg-primary" : "bg-[#D0D0D0]"} rounded-full py-4 mt-3 items-center `}
                    disabled={!isValid || isSubmitting}
                    onPress={handleSubmit}
                >
                    {isSubmitting ? (
                        <ActivityIndicator color="white" />
                    ) : (
                        <Text className={`font-bold text-lg ${isValid ? "text-white" : "text-gray-500"}`}>
                            RESET PASSWORD
                        </Text>
                    )}
                </TouchableOpacity>


            </View>
        </SafeAreaView>
    )
}

export default ResetPassword