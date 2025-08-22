import { IMAGES } from "@/assets/images";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
const SplashScreen = () => {
    return (
        <SafeAreaView className="flex-1" edges={["top"]}>
            <LinearGradient
                colors={["#A799FF", "#7260ED"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 0, y: 1 }}
                className="flex-1"
            >
                {/* Circles wrapper */}
                <View className="absolute -top-80 items-center w-full">
                    {/* Outer Light Black Circle */}
                    <View
                        style={{
                            width: 760, // manual size
                            height: 760,
                            borderRadius: 600,
                            backgroundColor: "rgba(0,0,0,0.2)", // light black
                            alignItems: "center",
                            justifyContent: "center",

                        }} className="absolute top"
                    >
                        {/* Inner Black Circle */}
                        <View
                            style={{
                                width: 720, // manual smaller size
                                height: 720,
                                borderRadius: 360, // should be half of width/height
                                backgroundColor: "#000", // pure black

                                // Shadow for iOS
                                shadowColor: "#000",
                                shadowOffset: { width: 0, height: 4 },
                                shadowOpacity: 0.25,
                                shadowRadius: 10,

                                // Shadow for Android
                                elevation: 8,
                            }}
                        />

                    </View>
                </View>

                <View className="absolute top-24">
                    {/* <Text className="text-white text-2xl font-bold">SplashScreen</Text> */}
                    <Image source={IMAGES.run} />
                </View>

                <View className="absolute bottom-5 w-full items-center justify-center pb-4 px-10">
                    <Image source={IMAGES.applogo} />
                    <Text className="text-white text-base text-center mt-2 font-montserrat font-semibold">
                        Personalized Performance Insights,{"\n"}Powered by You.
                    </Text>

                    {/* Button */}
                    <TouchableOpacity
                        activeOpacity={0.7}
                        className=" w-full bg-white px-10 py-3.5 rounded-full mt-14"
                         onPress={() => router.push('/(auth)')} 
                    >
                        <Text className="text-[#7260ED] font-semibold text-lg text-center">
                            GET STARTED
                        </Text>
                    </TouchableOpacity>
                </View>

            </LinearGradient>
        </SafeAreaView>
    )
}

export default SplashScreen