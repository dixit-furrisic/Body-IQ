import React from 'react';
import { ActivityIndicator, Image, Text, TouchableOpacity, View } from 'react-native';
interface ShadowButtonProps {
    text: string;
    image: any;
    onPress: () => void;
    isLoading?: boolean;
}
const SocialSignInButton = ({ text, image, onPress, isLoading }: ShadowButtonProps) => {
    return (
        <View
            style={{
                shadowColor: "gray",
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.25,
                shadowRadius: 4,
                elevation: 10, // Android shadow
                borderRadius: 9999, // match button radius

                overflow: "visible"
            }}
        >
            <TouchableOpacity
                onPress={onPress}
                className="flex-row items-center justify-center bg-white border border-fieldBorder rounded-full py-3 gap-4"
                activeOpacity={0.6}
            >
                {isLoading ? (
                    <ActivityIndicator size="small" color="#11274B" />
                ) : (
                    <>
                        <Image source={image} className="w-6 h-6" resizeMode="contain" />
                        <Text className="text-base font-semibold">{text}</Text>
                    </>
                )}
            </TouchableOpacity>
        </View>
    );
}

export default SocialSignInButton