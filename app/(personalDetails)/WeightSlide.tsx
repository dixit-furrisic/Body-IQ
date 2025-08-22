import { OnboardingContext } from '@/context/OnboardingContext';
import React, { useContext, useEffect, useRef, useState } from 'react';
import {
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

const WeightMeasurementScreen = ({ config, onChange }: any) => {

  // CONTEXT
  const context = useContext(OnboardingContext);
  const { state }: any = context;
  const savedWeight = state.answers[config.id];

  // STATES
  const [unit, setUnit] = useState('kg');
  const [currentWeight, setCurrentWeight] = useState(
    savedWeight?.unit === "kg" ? savedWeight.value : 70
  );
  const [currentWeightLbs, setCurrentWeightLbs] = useState(
    savedWeight?.unit === "lbs" ? savedWeight.value : 154
  );
  const scrollViewRef: any = useRef(null);
  const scrollViewRefLbs: any = useRef(null);

  // CONSTANTS FOR KG
  const MIN_WEIGHT_KG = 30;
  const MAX_WEIGHT_KG = 200;
  const WEIGHT_RANGE_KG = MAX_WEIGHT_KG - MIN_WEIGHT_KG;
  const SCALE_WIDTH_KG = WEIGHT_RANGE_KG * 12;
  const PIXELS_PER_KG = SCALE_WIDTH_KG / WEIGHT_RANGE_KG;

  // CONSTANTS FOR LBS
  const MIN_WEIGHT_LBS = 40; // ~30kg
  const MAX_WEIGHT_LBS = 440; // ~200kg
  const WEIGHT_RANGE_LBS = MAX_WEIGHT_LBS - MIN_WEIGHT_LBS;
  const SCALE_WIDTH_LBS = WEIGHT_RANGE_LBS * 12; 
  const PIXELS_PER_LBS = SCALE_WIDTH_LBS / WEIGHT_RANGE_LBS;

  // INITIAL SCROLL SETUP
  useEffect(() => {
    if (unit === 'kg') {
      // For horizontal scroll: left = min weight, right = max weight
      const initialScrollX = (currentWeight - MIN_WEIGHT_KG) * PIXELS_PER_KG;
      setTimeout(() => {
        scrollViewRef.current?.scrollTo({
          x: initialScrollX,
          animated: true
        });
      }, 100);
    } else {
      const initialScrollX = (currentWeightLbs - MIN_WEIGHT_LBS) * PIXELS_PER_LBS;
      setTimeout(() => {
        scrollViewRefLbs.current?.scrollTo({
          x: initialScrollX,
          animated: true
        });
      }, 100);
    }
  }, [unit]);

  // HANDLE KG SCROLL
  const handleScrollKg = (event: any) => {
    const scrollX = event.nativeEvent.contentOffset.x;
    const weightInKg = MIN_WEIGHT_KG + (scrollX / PIXELS_PER_KG);

    const clampedWeight = Math.max(MIN_WEIGHT_KG, Math.min(MAX_WEIGHT_KG, weightInKg));
    setCurrentWeight(Math.round(clampedWeight));

    onChange({ unit: "kg", value: Math.round(clampedWeight) });
  };

  // HANDLE LBS SCROLL
  const handleScrollLbs = (event: any) => {
   const scrollX = event.nativeEvent.contentOffset.x;
    const weightInLbs = MIN_WEIGHT_LBS + (scrollX / PIXELS_PER_LBS);

    const clampedWeight = Math.max(MIN_WEIGHT_LBS, Math.min(MAX_WEIGHT_LBS, weightInLbs));
    setCurrentWeightLbs(Math.round(clampedWeight));

    onChange({ unit: "lbs", value: Math.round(clampedWeight) });
  };

  // GENERATE KG SCALE MARKS
  const generateKgScaleMarks = () => {
    const marks = [];

    for (let weight = MIN_WEIGHT_KG; weight <= MAX_WEIGHT_KG; weight++) {
      const isMainMark = weight % 10 === 0;
      const isMidMark = weight % 5 === 0 && !isMainMark;
      const exactPosition = (weight - MIN_WEIGHT_KG) * PIXELS_PER_KG;

      marks.push(
        <View
          key={`kg-${weight}`}
          className="absolute top-0 -bottom-10 "
          style={{ left: Math.round(exactPosition), width: 1 }}
        >
          {isMainMark && (
            <View className="absolute bottom-0 top-52 mt-2 -ml-3 w-8 h-6 items-center justify-center">
              <Text className="text-gray-700 text-base font-medium">{weight}</Text>
            </View>
          )}

          <View className="flex-col items-center justify-center h-full">
            <View
              className={`bg-[#c2c2c2] rounded-full ${isMainMark
                ? "h-24 w-0.5"
                : isMidMark
                  ? "h-16 w-0.5"
                  : "h-10 w-0.5"
                }`}
            />
          </View>
        </View>
      );
    }
    return marks;
  };

  const generateLbsScaleMarks = () => {
    const marks = [];

    for (let weight = MIN_WEIGHT_LBS; weight <= MAX_WEIGHT_LBS; weight++) {
      const isMainMark = weight % 10 === 0;
      const isMidMark = weight % 5 === 0 && !isMainMark;
      const exactPosition = (weight - MIN_WEIGHT_KG) * PIXELS_PER_KG;

      marks.push(
        <View
          key={`kg-${weight}`}
          className="absolute top-0 -bottom-10 "
          style={{ left: Math.round(exactPosition), width: 1 }}
        >
          {isMainMark && (
            <View className="absolute bottom-0 top-52 mt-2 -ml-3 w-8 h-6 items-center justify-center">
              <Text className="text-gray-700 text-base font-medium">{weight}</Text>
            </View>
          )}

          <View className="flex-col items-center justify-center h-full">
            <View
              className={`bg-[#c2c2c2] rounded-full ${isMainMark
                ? "h-24 w-0.5"
                : isMidMark
                  ? "h-16 w-0.5"
                  : "h-10 w-0.5"
                }`}
            />
          </View>
        </View>
      );
    }
    return marks;
  };

  // FORMAT DISPLAY VALUE
  const getDisplayValue = () => {
    if (unit === 'kg') {
      return `${currentWeight} kg`;
    } else {
      return `${currentWeightLbs} lbs`;
    }
  };

  return (
    <View className="flex-1">
      <StatusBar barStyle="dark-content" backgroundColor="#f9fafb" />

      {/* Header with unit toggle */}
      <View className="absolute top-5 left-0 right-0 z-50 px-6">
        <View className="bg-white rounded-full p-1 flex-row self-center shadow-lg border border-gray-200">
          <TouchableOpacity
            className={`px-6 py-3 rounded-full ${unit === 'kg' ? 'bg-gray-400 shadow-sm' : 'bg-transparent'
              }`}
            onPress={() => setUnit('kg')}
          >
            <Text className="font-semibold">Kg</Text>
          </TouchableOpacity>
          <TouchableOpacity
            className={`px-6 py-3 rounded-full ${unit === 'lbs' ? 'bg-gray-400 shadow-sm' : 'bg-transparent'
              }`}
            onPress={() => setUnit('lbs')}
          >
            <Text className="font-semibold">Lbs</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View className="absolute top-36 w-full items-center">
        <Text className="text-primary font-bold text-2xl">
          {getDisplayValue()}
        </Text>
      </View>

      {/* Fixed vertical measurement line at center */}
      <View className="absolute top-0 bottom-0 z-40 left-1/2 -ml-0.5" style={{ width: 1 }}>
        {/* Vertical measurement line */}
        <View className="absolute top-52 bottom-20 w-0.5 bg-primary z-3 flex-col items-center">
          <View className="w-2 h-2 rounded-full bg-primary -mt-1" />
        </View>

      </View>


      {/* Horizontal Scrollable Scale at Bottom */}
      {unit === 'kg' && (
        <View
          className="absolute bottom-1 left-0 right-0"
          style={{
            height: 250,
          }}
        >
          <ScrollView
            ref={scrollViewRef}
            className="flex-1"
            horizontal
            showsHorizontalScrollIndicator={false}
            onScroll={handleScrollKg}
            scrollEventThrottle={16}
            contentContainerStyle={{
              width: SCALE_WIDTH_KG + 334,
              paddingHorizontal: 166,
            }}
          >
            {/* Scale marks container */}
            <View className="relative" style={{ width: SCALE_WIDTH_KG }}>
              {generateKgScaleMarks()}
            </View>
          </ScrollView>
        </View>
      )}

      {unit === 'lbs' && (
        <View
          className="absolute bottom-0 left-0 right-0"
          style={{
            height: 250,
          }}
        >
          <ScrollView
            ref={scrollViewRefLbs}
            className="flex-1"
            horizontal
            showsHorizontalScrollIndicator={false}
            onScroll={handleScrollLbs}
            scrollEventThrottle={16}
            contentContainerStyle={{
              width: SCALE_WIDTH_LBS + 332,
              paddingHorizontal: 46,

            }}
          >
            <View className="relative " style={{ width: SCALE_WIDTH_LBS }}>
              {generateLbsScaleMarks()}
            </View>
          </ScrollView>
        </View>
      )}
    </View>
  );
};

export default WeightMeasurementScreen;