import React, { useRef } from "react";
import { TextInput, View } from "react-native";

interface OtpInputProps {
    value: string[];
    onChange: (value: string[]) => void;
    length?: number;
}

const OtpInput: React.FC<OtpInputProps> = ({ value, onChange, length = 4 }) => {

    const inputs = useRef<Array<TextInput | null>>([]);

    const handleChange = (text: string, index: number) => {
        const newValue = [...value];
        newValue[index] = text.slice(-1);
        onChange(newValue);

        if (text && index < length - 1) {
            inputs.current[index + 1]?.focus();
        }
    };

    const handleKeyPress = (e: any, index: number) => {
        if (e.nativeEvent.key === "Backspace" && !value[index] && index > 0) {
            const newValue = [...value];
            newValue[index - 1] = ""; 
            onChange(newValue);
            inputs.current[index - 1]?.focus();
        }
    };


    return (
        <View className="flex-row justify-center space-x-1 mt-2 gap-2">
            {Array.from({ length }).map((_, i) => (
                <TextInput
                    key={i}
                    ref={(ref: any) => (inputs.current[i] = ref)}                    
                    className="bg-white border border-[#E6E6E6] rounded-full w-[48px] h-[50px] 
                     text-center text-lg text-black"
                    value={value[i] || ""}
                    onChangeText={(text) => handleChange(text, i)}
                    keyboardType="number-pad"
                    maxLength={1}
                    onKeyPress={(e) => handleKeyPress(e, i)}
                />
            ))}
        </View>
    );
};

export default OtpInput;

