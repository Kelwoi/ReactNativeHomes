import React, { useState } from 'react';
import { Button, StyleSheet, View } from 'react-native';
import ProgressBar from '../../components/ProgressBar';

export default function App() {
  const [progress, setProgress] = useState(25);

  const handleNext = () => {
    setProgress(prev => (prev >= 100 ? 0 : prev + 25));
  };

  return (
    <View style={styles.container}>
      <ProgressBar progress={progress} />
      <Button title="Next" onPress={handleNext} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
});
