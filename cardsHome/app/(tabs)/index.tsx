import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Card from '../../components/Card';

export default function App() {
  const [cards, setCards] = useState(['♠', '♥', '♦', '♣']);

  const removeTopCard = () => {
    setCards((prev) => prev.slice(1));
  };

  return (
    <View style={styles.container}>
      {cards.map((card, index) => (
        <Card
          key={card}
          card={card}
          onSwipe={removeTopCard}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#111',
  },
});
