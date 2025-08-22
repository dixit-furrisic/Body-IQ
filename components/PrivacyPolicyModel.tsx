import { IMAGES } from '@/assets/images';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    Image,
    Modal,
    ScrollView,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

export const PrivacyModal = ({
    visible,
    onClose,
    onAgree,
    title = "Get Started Now",
    modalTitle = "Privacy Policy & T&C",
    privacyText = [
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. ",
        "It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.",
        "It has survived not only five centuries, but also ... ."
    ],
    checkboxText = "I Agree Privacy Policy And Terms and Conditions",
    agreeButtonText = "AGREE",
    loginText = "Already have an account?",
    loginLinkText = "Login"
}: any) => {
    const [isAgreed, setIsAgreed] = useState(false);

    const handleAgree = () => {
        if (isAgreed && onAgree) {
            onAgree();
            setIsAgreed(false);
        }
    };

    const handleClose = () => {
        setIsAgreed(false); // Reset state when closing
        if (onClose) {
            onClose();
        }
    };

    return (
        <Modal
            animationType="fade"
            transparent={true}
            visible={visible}
            onRequestClose={handleClose}
        >
            <View className="flex-1 bg-black/50 justify-center items-center px-4">
                <View className="bg-white rounded-3xl h-full w-full max-w-sm max-h-[80%] shadow-2xl">
                    {/* Header */}
                    <View className="flex-row justify-end items-center p-4 pb-0 border-gray-100 rounded-t-3xl">
                        <TouchableOpacity
                            onPress={handleClose}
                            className="w-8 h-8 bg-red-500 rounded-full items-center justify-center"
                        >
                            <Text className="text-white text-2xl font-bold">×</Text>
                        </TouchableOpacity>
                    </View>

                    <ScrollView className="flex-1 p-6 pt-0" showsVerticalScrollIndicator={false}>
                        {/* Icon */}
                        <View className="items-center mb-6">
                            <View className="w-24 h-24 bg-green-100 rounded-full items-center justify-center">
                                <Image
                                    source={IMAGES.privacyimage}   // your image source
                                    className="w-10 h-10"          // adjust size as needed
                                    resizeMode="contain"           // keeps image aspect ratio
                                />
                            </View>
                        </View>


                        {/* Title */}
                        <Text className="text-xl font-bold text-center text-gray-900 mb-6">
                            {modalTitle}
                        </Text>

                        {/* Content */}
                        {privacyText.map((paragraph: any, index: any) => (
                            <Text key={index} className="text-[#878787] leading-6 mb-4">
                                {paragraph}
                            </Text>
                        ))}

                        {/* Checkbox */}
                        <TouchableOpacity
                            onPress={() => setIsAgreed(!isAgreed)}
                            className="flex-row items-center mb-6"
                        >
                            <View
                                className={`w-6 h-6 rounded-full mr-2 justify-center items-center ${isAgreed ? "bg-primary" : "border border-fieldBorder"
                                    }`}
                            >
                                {isAgreed && <Ionicons name="checkmark" size={16} color="white" />}
                            </View>
                            <Text className="text-base text-[#878787] flex-1">{checkboxText}</Text>
                        </TouchableOpacity>

                        {/* Agree Button */}
                        <TouchableOpacity
                            onPress={handleAgree}
                            className={` self-auto rounded-full py-4 items-center
                                ${isAgreed ? "bg-primary text-white" : "bg-[#D0D0D0]"} `}
                            disabled={!isAgreed}
                        >
                            <Text
                                className={`text-center font-semibold ${isAgreed ? 'text-white' : 'text-gray-500'
                                    }`}
                            >
                                {agreeButtonText}
                            </Text>
                        </TouchableOpacity>


                    </ScrollView>
                </View>
            </View>
        </Modal>
    );
};