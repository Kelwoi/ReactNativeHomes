import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
    useAnimatedStyle,
    withTiming,
} from 'react-native-reanimated';

type Props = {
  progress: number; // 0–100
};

export default function ProgressBar({ progress }: Props) {
  const animatedStyle = useAnimatedStyle(() => {
    return {
      width: withTiming(`${progress}%`, { duration: 500 }),
      backgroundColor: getColor(progress),
    };
  });

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.bar, animatedStyle]}>
        <Text style={styles.label}>{progress}%</Text>
      </Animated.View>
    </View>
  );
}

function getColor(p: number) {
  if (p <= 25) return '#4CAF50'; // green
  if (p <= 50) return '#2196F3'; // blue
  if (p <= 75) return '#FFEB3B'; // yellow
  return '#F44336'; // red
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 30,
    backgroundColor: '#ddd',
    borderRadius: 8,
    overflow: 'hidden',
  },
  bar: {
    height: '100%',
    justifyContent: 'center',
    paddingLeft: 10,
  },
  label: {
    color: '#000',
    fontWeight: 'bold',
  },
});
