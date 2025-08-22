import { OnboardingContext } from '@/context/OnboardingContext';
import { stepsJson } from '@/JSON';
import React, { useContext, useEffect, useRef, useState } from 'react';
import {
    Animated,
    TouchableWithoutFeedback,
    View
} from 'react-native';

const ITEM_HEIGHT = 130;
const VISIBLE_ITEMS = 3;
const MID_INDEX = Math.floor(VISIBLE_ITEMS / 2);

// Create a separate component for the number items
const NumberItem = React.memo(({ item, scrollY, index, onPress, itemHeight,selectedAge }: any) => {
    const inputRange = [
        (index - MID_INDEX) * itemHeight,
        index * itemHeight,
        (index + MID_INDEX) * itemHeight,
    ];

    const scale = scrollY.interpolate({
        inputRange,
        outputRange: [0.8, 1.2, 0.8],
        extrapolate: 'clamp',
    });

    const opacity = scrollY.interpolate({
        inputRange,
        outputRange: [0.3, 1, 0.3],
        extrapolate: 'clamp',
    });

    const textScale = scrollY.interpolate({
        inputRange,
        outputRange: [1.1, 1.2, 1.1],
        extrapolate: 'clamp',
    });
       
    const isSelected = item === selectedAge;    
    const color = isSelected ? '#1a202c' : '#9ca3af';

    return (
        <TouchableWithoutFeedback onPress={onPress}>
            <Animated.View
                className="justify-center items-center px-5 relative"
                style={{
                    height: itemHeight,
                    opacity,
                    transform: [{ scale }],
                }}
            >
                <Animated.Text

                    style={{
                        
                        fontFamily: "Montserrat-SemiBold",
                        color: color,
                        fontSize: 75,
                        transform: [{ scale: textScale }]
                    }}
                    className='z-3 text-primary'>
                    {item}
                </Animated.Text>
            </Animated.View>
        </TouchableWithoutFeedback>
    );
});

const AgeSlider = ({ config, onChange, value = 24 }: any) => {

    const context = useContext(OnboardingContext);
    if (!context) return null;

    const { state, setAnswer } = context;
    const currentStep = stepsJson[state.currentStep];

    const { min, max } = config;
    const [selectedAge, setSelectedAge] = useState(state.answers.age || value );
    
    const flatListRef: any = useRef(null);
    const scrollY = useRef(new Animated.Value(0)).current;    


    const ageOptions = Array.from({ length: max - min + 1 }, (_, i) => min + i);
  

    useEffect(() => {
        // Scroll to initial selected age
        setTimeout(() => {
            if (flatListRef.current) {
                const initialIndex = ageOptions.indexOf(selectedAge);
                flatListRef.current.scrollToIndex({
                    index: initialIndex,
                    animated: true,
                    // viewPosition: 0.5
                });
            }
        }, 0);
    }, []);

    const onScroll = Animated.event(
        [{ nativeEvent: { contentOffset: { y: scrollY } } }],
        { useNativeDriver: true }
    );

    const onMomentumScrollEnd = (event: any) => {
        const y = event.nativeEvent.contentOffset.y;
        const index = Math.round(y / ITEM_HEIGHT);
        const newAge = Math.min(Math.max(min, ageOptions[index]), max);

        if (newAge !== selectedAge) {
            setSelectedAge(newAge);
            setAnswer(currentStep.id, newAge)
            if (onChange) onChange(newAge);
        }
    };

    const getItemLayout = (data: any, index: any) => ({
        length: ITEM_HEIGHT,
        offset: ITEM_HEIGHT * index,
        index,
    });

    const scrollToAge = (age: any) => {
        flatListRef.current.scrollToIndex({
            index: ageOptions.indexOf(age),
            animated: true,
        });
    };

    const renderItem = ({ item, index }: any) => {
        return (
            <NumberItem
                item={item}
                scrollY={scrollY}
                index={index}
                onPress={() => scrollToAge(item)}
                itemHeight={ITEM_HEIGHT}
                selectedAge={selectedAge}
            />
        );
    };

    return (
        <View className="flex-1 items-center justify-center px-6 relative">

            {/* Number Picker Container */}
            <View className="h-[390px] w-full justify-center items-center  relative">
                {/* Static Outer Circle */}
                <View className="w-[250px] h-[250px] rounded-full bg-[#FAFAFA] absolute z-1" />

                {/* Static Inner Circle */}
                <View className="w-[182px] h-[182px] rounded-full bg-white border border-[#E6E6E6] absolute z-2" />

                {/* Three lines extending from number to right edge */}
                <View className="absolute -right-36  top-1/3 w-1/2 h-0.5 bg-[#D9D9D9] z-3 "
                    style={{ top: `${16}%`, paddingRight: -20 }} />

                <View className="absolute -right-[104px] top-1/2 w-1/2 h-0.5 bg-primary z-3 flex-row items-center"
                    style={{ marginLeft: 40, top: `${50}%` }}>
                    <View className="w-2 h-2 rounded-full bg-primary -ml-1" />
                </View>

                <View className="absolute -right-36  w-1/2 h-0.5 bg-[#D9D9D9] z-3"
                    style={{ marginLeft: 20, top: `${82}%` }} />



                <Animated.FlatList
                    ref={flatListRef}
                    data={ageOptions}
                    renderItem={renderItem}
                    keyExtractor={item => item.toString()}
                    showsVerticalScrollIndicator={false}
                    snapToInterval={ITEM_HEIGHT}
                    decelerationRate="fast"
                    onScroll={onScroll}
                    onMomentumScrollEnd={onMomentumScrollEnd}
                    getItemLayout={getItemLayout}
                    contentContainerStyle={{
                        paddingVertical: ITEM_HEIGHT,
                    }}
                    initialNumToRender={20}
                    maxToRenderPerBatch={20}
                    windowSize={11}
                />
            </View>
        </View>
    );
};

export default AgeSlider;