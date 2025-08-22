import { ICONS } from '@/assets/icons';
import { OnboardingContext } from '@/context/OnboardingContext';
import React, { useContext, useState } from 'react';
import {
    Image,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

const GenderSelectorScreen = ({ config, onChange }: any) => {

    const context = useContext(OnboardingContext);
    if (!context) return null;

    const { state } = context;    

    const [selectedGender, setSelectedGender] = useState(state.answers.gender || 'female');

    const handleGenderSelect = (gender: any) => {
        setSelectedGender(gender);
        onChange(gender);
    };
    const GenderOption = ({
        gender,
        label,
        icon,
        isSelected,
        handleGenderSelect
    }: any) => {
        return (
            <TouchableOpacity
                className="items-center"
                onPress={() => handleGenderSelect(gender)}
                activeOpacity={0.7}
            >
                {/* Icon Container with Label Inside */}
                <View
                    className={`
                    w-36 h-36 rounded-full items-center justify-center p-4
                    ${isSelected
                            ? 'border-2 border-[#11274B] bg-white'
                            : 'border border-[#EBEBEB] bg-white shadow'
                        }
                `}
                    style={isSelected ? {} : {
                        shadowColor: '#D4D4D4',
                        shadowOffset: { width: 0, height: 4 },
                        shadowOpacity: 0.25,
                        shadowRadius: 4,
                        elevation: 4
                    }}
                >
                    {/* Gender Icon */}
                    <Image
                        source={icon}
                        resizeMode="contain"
                        className="h-9 w-9 mb-2"
                    />

                    {/* Divider line between image and text */}
                    <View className="w-[30px] h-[2px] bg-[#D9D9D9] my-2" />

                    {/* Label inside the circle */}
                    <Text
                        className={`
                        text-lg font-semibold text-center mt-1 
                        ${isSelected ? 'text-[#11274B]' : 'text-gray-600'}
                    `}
                    >
                        {label}
                    </Text>
                </View>
            </TouchableOpacity>
        );
    };


    return (
        <View className="flex-1 ">

            {/* Gender Options Container */}
            <View className="flex-1 justify-center items-center px-8">
                <View className="w-full max-w-sm">

                    {/* Male Option */}
                    <View className="items-center mb-12">
                        <GenderOption
                            gender="male"
                            label="Male"
                            icon={ICONS.male}
                            isSelected={selectedGender === 'male'}
                            size="large"
                            handleGenderSelect={handleGenderSelect}

                        />
                    </View>

                    {/* Female Option - Larger and Centered */}
                    <View className="items-center mb-12">
                        <GenderOption
                            gender="female"
                            label="Female"
                            icon={ICONS.female}
                            isSelected={selectedGender === 'female'}
                            size="large"
                            handleGenderSelect={handleGenderSelect}

                        />
                    </View>

                    {/* Other Option */}
                    <View className="items-center mb-8">
                        <GenderOption
                            gender="other"
                            label="Other"
                            icon={ICONS.other}
                            isSelected={selectedGender === 'other'}
                            size="medium"
                            handleGenderSelect={handleGenderSelect}
                        />
                    </View>

                </View>
            </View>
           
        </View>
    );
};

export default GenderSelectorScreen;