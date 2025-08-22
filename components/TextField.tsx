import { useState } from "react";
import { Image, Text, TextInput, TouchableOpacity, View } from "react-native";

interface TextFieldProps {
    label: string;
    placeholder?: string;
    icon?: any;
    value?: string;
    onChangeText?: (text: string) => void;
    isPassword?: boolean; // new prop
    passwordIcon?: { open: any; closed: any };
    className?: string;
    error?: any;
    onBlur?: any;
}

export default function TextField({
    label,
    placeholder,
    icon = "person-outline",
    value,
    onChangeText,
    onBlur,
    isPassword,
    passwordIcon,
    error,
    className,
    ...rest
}: TextFieldProps) {

    const [showPassword, setShowPassword] = useState(false);
    return (<>
        <View className={`w-full mb-4 ${className}`}>

            {/* Label */}
            <View className="flex-row items-center ml-2">
                {icon && (
                    <Image
                        source={icon}
                        className="size-5 mr-3 color-[#11274B]"
                        resizeMode="contain"
                    />
                )}
                <Text className="font-semibold mb-2">{label}</Text>
            </View>

            {/* Input wrapper */}
            <View className="flex-row items-center bg-fieldBg border border-fieldBorder rounded-full px-2 py-1 ">
                <TextInput
                    className="flex-1  text-base text-primary pl-3"
                    placeholder={placeholder}
                    placeholderTextColor="#999"
                    value={value}
                    onChangeText={onChangeText}
                    secureTextEntry={isPassword && !showPassword}
                    onBlur={onBlur}
                     {...rest}   
                />

                {isPassword && passwordIcon && (
                    <TouchableOpacity
                        onPress={() => setShowPassword(!showPassword)}
                        className="p-2 mr-2"
                    >
                        <Image
                            source={showPassword ? passwordIcon.open : passwordIcon.closed}
                            className="w-5 h-5"
                            resizeMode="contain"
                        />
                    </TouchableOpacity>
                )}

            </View>
            {error ? <Text className="text-red-500 ml-2 text-base mt-[3px]">{error}</Text> : null}
        </View>

    </>
    );
}
