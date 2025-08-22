import { IMAGES } from '@/assets/images';
import { OnboardingContext } from '@/context/OnboardingContext';
import React, { useContext, useEffect, useRef, useState } from 'react';
import {
  Image,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

const HeightMeasurementScreen = ({ config, onChange }: any) => {

  // CONTEXT
  const context = useContext(OnboardingContext);
  const { state }: any = context;
  const isFemale = state.answers.gender === 'female'
  const savedHeight = state.answers[config.id];

  // STATES
  const [unit, setUnit] = useState('ft');
  const [currentHeight, setCurrentHeight] = useState(
    savedHeight?.unit === "cm" ? savedHeight.value : 170
  );
  const [currentHeightFt, setCurrentHeightFt] = useState(
    savedHeight?.unit === "ft" ? savedHeight.value : { feet: 8, inches: 7 }
  );
  const scrollViewRef: any = useRef(null);
  const scrollViewRefFt: any = useRef(null);

  // CONSTANTS
  const MIN_HEIGHT_CM = 70;
  const MAX_HEIGHT_CM = 290;
  const HEIGHT_RANGE_CM = MAX_HEIGHT_CM - MIN_HEIGHT_CM;
  const SCALE_HEIGHT = HEIGHT_RANGE_CM * 11;
  const PIXELS_PER_CM = SCALE_HEIGHT / HEIGHT_RANGE_CM;
  const CM_PER_INCH = 1;

  // Constants for FT mode
  const MIN_FEET = 4;
  const MAX_FEET = 10;
  const PIXELS_PER_INCH = 11;

  const cmToInches = (cm: number) => cm / CM_PER_INCH;
  const inchesToCm = (inches: number) => inches * CM_PER_INCH;

  useEffect(() => {
    if (unit === 'cm') {
      const initialScrollY = (MAX_HEIGHT_CM - currentHeight) * PIXELS_PER_CM;
      setTimeout(() => {
        scrollViewRef.current?.scrollTo({
          y: initialScrollY,
          animated: true
        });
      }, 100);
    } else {
      const currentTotalInches = (currentHeightFt.feet - MIN_FEET) * 12 + currentHeightFt.inches;
      const maxTotalInches = (MAX_FEET - MIN_FEET) * 12;
    
      const initialScrollY = (maxTotalInches - currentTotalInches) * PIXELS_PER_INCH;
      setTimeout(() => {
        scrollViewRefFt.current?.scrollTo({
          y: initialScrollY,
          animated: true
        });
      }, 100);
    }
  }, [unit]);


  const cmToFeetInches = (cm: number) => {
    const totalInches = cm * 0.393701;
    const feet = Math.floor(totalInches / 12);
    const inches = Math.round(totalInches % 12);
    return { feet, inches };
  };

  const handleScroll = (event: any) => {
    const scrollY = event.nativeEvent.contentOffset.y;
    const heightInCm = MAX_HEIGHT_CM - (scrollY / PIXELS_PER_CM);

    const clampedHeight = Math.max(MIN_HEIGHT_CM, Math.min(MAX_HEIGHT_CM, heightInCm));
    setCurrentHeight(Math.round(clampedHeight));

    onChange({ unit: "cm", value: Math.round(clampedHeight) });
  };

  // Handle scroll for FT mode
  const handleScrollFt = (event: any) => {
    const scrollY = event.nativeEvent.contentOffset.y;
    const totalInchesRange = (MAX_FEET - MIN_FEET) * 12;
    const totalInchesFromMax = scrollY / PIXELS_PER_INCH;
    const totalInchesFromMin = totalInchesRange - totalInchesFromMax;

    const feet = MIN_FEET + Math.floor(totalInchesFromMin / 12);
    const inches = Math.floor(totalInchesFromMin % 12);

    const clampedFeet = Math.max(MIN_FEET, Math.min(MAX_FEET, feet));
    const clampedInches = Math.max(0, Math.min(11, inches));

    const newHeight = { feet: clampedFeet, inches: clampedInches };
    setCurrentHeightFt(newHeight);
    onChange(newHeight);
    onChange({ unit: "ft", value: newHeight });
  };

  // Generate FT scale marks (bottom → top)
  const generateFtScaleMarks = () => {
    const marks = [];

    for (let feet = MIN_FEET; feet <= MAX_FEET; feet++) {
      for (let inch = 0; inch < 12; inch++) {
        if (feet === MAX_FEET && inch > 0) continue;
        const totalInchesFromBottom = (feet - MIN_FEET) * 12 + inch;
        const exactPosition = totalInchesFromBottom * PIXELS_PER_INCH;

        const isFootMark = inch === 0;
        const isHalfFootMark = inch === 6;

        marks.push(
          <View
            key={`ft-${feet}-${inch}`}
            className="absolute left-0 -right-10"
            style={{ bottom: exactPosition }} // ⬅️ changed from top → bottom
          >
            {isFootMark && (
              <View className="absolute left-0 -top-2 h-4 w-12 items-end justify-center">
                <Text className="text-gray-700 text-sm font-medium">
                  {feet}ft
                </Text>
              </View>
            )}

            <View className="flex-row justify-center">
              <View
                className={`bg-[#c2c2c2] rounded-full ${isFootMark
                  ? "w-24 h-0.5"
                  : isHalfFootMark
                    ? "w-16 h-0.5"
                    : "w-12 h-0.5"
                  }`}
              />
            </View>
          </View>
        );
      }
    }
    return marks;
  };
  // Generate CM scale marks (bottom → top)
  const generateCmScaleMarks = () => {
    const marks = [];

    if (unit === "cm") {
      const totalCm = MAX_HEIGHT_CM - MIN_HEIGHT_CM;

      for (let height = MIN_HEIGHT_CM; height <= MAX_HEIGHT_CM; height++) {
        const isMainMark = height % 10 === 0;
        const isMidMark = height % 5 === 0 && !isMainMark;
        const exactPosition =
          ((MAX_HEIGHT_CM - height) / totalCm) * (SCALE_HEIGHT - 1);

        marks.push(
          <View
            key={`cm-${height}`}
            className="absolute left-0 -right-10"
            style={{ top: Math.round(exactPosition), height: 1 }}
          >
            {isMainMark && (
              <View className="absolute left-0 -top-2 h-4 w-10 items-end justify-center">
                <Text className="text-gray-700 text-sm font-medium">{height}</Text>
              </View>
            )}

            <View className="flex-row justify-center">
              <View
                className={`bg-[#c2c2c2] rounded-full ${isMainMark
                  ? "w-24 h-0.5"
                  : isMidMark
                    ? "w-16 h-0.5"
                    : "w-12 h-0.5"
                  }`}
              />
            </View>
          </View>
        );
      }
    } else {
      // ------- FT MODE -------
      const minInches = Math.floor(cmToInches(MIN_HEIGHT_CM));
      const maxInches = Math.ceil(cmToInches(MAX_HEIGHT_CM));

      for (let inch = minInches; inch <= maxInches; inch++) {
        const cmValue = inchesToCm(inch);
        const exactPosition =
          ((MAX_HEIGHT_CM - cmValue) / HEIGHT_RANGE_CM) * (SCALE_HEIGHT - 1);

        const isFoot = inch % 12 === 0;     // whole foot
        const isHalf = inch % 6 === 0 && !isFoot; // half foot
        const { feet } = cmToFeetInches(cmValue);

        marks.push(
          <View
            key={`inch-${inch}`}
            className="absolute left-0 -right-10"
            style={{ top: Math.round(exactPosition), height: 1 }}
          >
            {/* Label ONLY on whole feet */}
            {isFoot && (
              <View className="absolute left-0 -top-2 h-4 w-12 items-end justify-center">
                <Text className="text-gray-700 text-sm font-medium">
                  {feet}ft
                </Text>
              </View>
            )}

            {/* Tick line */}
            <View className="flex-row justify-center">
              <View
                className={`bg-[#c2c2c2] rounded-full ${isFoot
                  ? "w-24 h-0.5"   // major line
                  : isHalf
                    ? "w-16 h-0.5"   // medium line at 6"
                    : "w-12 h-0.5"   // small line at 1"
                  }`}
              />
            </View>
          </View>
        );
      }
    }

    return marks;
  };
  // Format display value
  const getDisplayValue = () => {
    if (unit === 'cm') {
      return `${currentHeight} cm`;
    } else {
      return `${currentHeightFt.feet}'${currentHeightFt.inches}"`;
    }
  };

  return (
    <View className="flex-1">
      <StatusBar barStyle="dark-content" backgroundColor="#f9fafb" />

      {/* Header with unit toggle */}
      <View className="absolute top-5 left-0 right-0 z-50 px-6">
        <View className="bg-white rounded-full p-1 flex-row self-center shadow-lg border border-gray-200">
          <TouchableOpacity
            className={`px-6 py-3 rounded-full ${unit === 'cm' ? 'bg-gray-400 shadow-sm' : 'bg-transparent'
              }`}
            onPress={() => setUnit('cm')}
          >
            <Text
              className={`font-semibold `}
            >
              Cm
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            className={`px-6 py-3 rounded-full ${unit === 'ft' ? 'bg-gray-400 shadow-sm' : 'bg-transparent'
              }`}
            onPress={() => setUnit('ft')}
          >
            <Text
              className={`font-semibold `}
            >
              Ft
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Fixed horizontal measurement line above the image */}
      <View className="absolute left-0 right-0 z-40 top-32 mt-8" style={{ height: 1 }}>
        {/* Full width measurement line with round tip */}
        <View className="absolute left-10 right-0 h-0.5 bg-primary z-3 flex-row items-center">
          <View className="w-2 h-2 rounded-full bg-primary -ml-1" />
        </View>

        {/* Height value displayed above the line */}
        <View className="absolute left-9 -mt-[75px] top-12">
          <Text className="text-primary font-bold text-2xl">
            {getDisplayValue()}
          </Text>
        </View>
      </View>

      {/* Fixed Person Image */}
      <View className="absolute left-8 z-30 top-48">
        <Image
          source={isFemale ? IMAGES.fperson : IMAGES.mperson}
          resizeMode="contain"
        />
      </View>

      {/* Scrollable Scale on Right Side */}
      {unit === 'cm' && (<View
        className="absolute right-0"
        style={{
          top: 100,
          bottom: 18,
          width: 130,
          marginRight: -15
        }}
      >
        <ScrollView
          ref={scrollViewRef}
          className="flex-1"
          showsVerticalScrollIndicator={false}
          onScroll={handleScroll}
          scrollEventThrottle={16}
          contentContainerStyle={{
            height: 2835,
            paddingVertical: 33,
          }}
        >
          {/* Scale marks container */}
          <View className="relative" style={{ height: SCALE_HEIGHT }}>
            {generateCmScaleMarks()}
          </View>
        </ScrollView>
      </View>)}

      {unit === 'ft' && (
        <View
          className="absolute right-0"
          style={{
            top: 100,
            bottom: 18,
            width: 130,
            marginRight: -15
          }}
        >
          <ScrollView
            ref={scrollViewRefFt}
            className="flex-1"
            showsVerticalScrollIndicator={false}
            onScroll={handleScrollFt}
            scrollEventThrottle={16}
            contentContainerStyle={{
              height: 1215,
              paddingVertical: 33,
            }}
          >
            <View className="relative" style={{ height: 800 }}>
              {generateFtScaleMarks()}
            </View>
          </ScrollView>
        </View>
      )}
    </View>
  );
};

export default HeightMeasurementScreen;