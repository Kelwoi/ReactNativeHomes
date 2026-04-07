import React from 'react';
import { Dimensions, StyleSheet } from 'react-native';
import {
    Gesture,
    GestureDetector,
} from 'react-native-gesture-handler';
import Animated, {
    runOnJS,
    useAnimatedStyle,
    useSharedValue,
    withSpring,
    withTiming,
} from 'react-native-reanimated';

const { width } = Dimensions.get('window');
const SWIPE_THRESHOLD = width * 0.25;

type Props = {
  card: string;
  onSwipe: () => void;
};

export default function Card({ card, onSwipe }: Props) {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);

  const gesture = Gesture.Pan()
    .onUpdate((e) => {
      translateX.value = e.translationX;
      translateY.value = e.translationY;
    })
    .onEnd(() => {
      const shouldRemove = Math.abs(translateX.value) > SWIPE_THRESHOLD;

      if (shouldRemove) {
        translateX.value = withTiming(
          translateX.value > 0 ? width : -width,
          { duration: 300 },
          () => runOnJS(onSwipe)()
        );
      } else {
        translateX.value = withSpring(0);
        translateY.value = withSpring(0);
      }
    });

  const animatedStyle = useAnimatedStyle(() => {
    const rotate = translateX.value / 20;

    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        { rotate: `${rotate}deg` },
      ],
    };
  });

  return (
    <GestureDetector gesture={gesture}>
      <Animated.View style={[styles.card, animatedStyle]}>
        <Animated.Text style={styles.text}>{card}</Animated.Text>
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  card: {
    width: width * 0.5,      // було 0.8
    height: width * 0.7,     // було 1.1
    backgroundColor: '#ff4d4d',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
  },
  text: {
    fontSize: 48,             // було 80
    color: '#fff',
  },
});

