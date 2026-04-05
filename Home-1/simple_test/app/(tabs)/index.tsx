import { useState } from 'react';
import { Alert, Button, ScrollView, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

const questions: Question[] = [
  {
    text: 'Як ви зазвичай реагуєте на нову ідею?',
    options: [
      { label: 'Відразу дію, шукаю результат', temperament: 'choleric' },
      { label: 'Радію, починаю спілкуватись', temperament: 'sanguine' },
      { label: 'Обмірковую, перевіряю деталі', temperament: 'melancholic' },
      { label: 'Спокійно приймаю, не поспішаю', temperament: 'phlegmatic' },
    ],
  },
  {
    text: 'Як вас частіше описують друзі?',
    options: [
      { label: 'Рішучий і активний', temperament: 'choleric' },
      { label: 'Веселий і відкритий', temperament: 'sanguine' },
      { label: 'Уважний і ретельний', temperament: 'melancholic' },
      { label: 'Спокійний і надійний', temperament: 'phlegmatic' },
    ],
  },
  {
    text: 'Що для вас важливіше в роботі?',
    options: [
      { label: 'Досягати швидко і впевнено', temperament: 'choleric' },
      { label: 'Працювати з командою, щоб було приємно', temperament: 'sanguine' },
      { label: 'Мати порядок і чіткий план', temperament: 'melancholic' },
      { label: 'Підтримувати стабільність і комфорт', temperament: 'phlegmatic' },
    ],
  },
  {
    text: 'Як ви почуваєтеся у великій компанії людей?',
    options: [
      { label: 'Розмовляю, знайомлюсь з усіма', temperament: 'sanguine' },
      { label: 'Лідирую і організовую', temperament: 'choleric' },
      { label: 'Спостерігаю і слухаю', temperament: 'melancholic' },
      { label: 'Насолоджуюсь спокійною присутністю', temperament: 'phlegmatic' },
    ],
  },
];

type TemperamentKey = 'sanguine' | 'melancholic' | 'choleric' | 'phlegmatic';

type QuestionOption = {
  label: string;
  temperament: TemperamentKey;
};

type Question = {
  text: string;
  options: QuestionOption[];
};

const temperamentLabels: Record<TemperamentKey, string> = {
  sanguine: 'Сангвінік',
  melancholic: 'Меланхолік',
  choleric: 'Холерик',
  phlegmatic: 'Флегматик',
};

const temperamentDescriptions: Record<TemperamentKey, string> = {
  sanguine: 'Ви енергійні, товариські та оптимістичні. Любите ділитися емоціями і швидко адаптуєтесь.',
  melancholic: 'Ви уважні, обдумані й чутливі. Вам важливі глибина, порядок та якість деталей.',
  choleric: 'Ви цілеспрямовані, рішучі та активні. Любите контролювати процес і досягати результатів.',
  phlegmatic: 'Ви спокійні, врівноважені та надійні. Вам комфортно у стабільному середовищі і ви цінуєте мир.',
};

export default function HomeScreen() {
  const [started, setStarted] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [scores, setScores] = useState<Record<TemperamentKey, number>>({
    sanguine: 0,
    melancholic: 0,
    choleric: 0,
    phlegmatic: 0,
  });
  const [result, setResult] = useState<TemperamentKey | null>(null);

  const startQuiz = () => {
    setStarted(true);
    setQuestionIndex(0);
    setScores({ sanguine: 0, melancholic: 0, choleric: 0, phlegmatic: 0 });
    setResult(null);
  };

  const finishQuiz = (finalResult: TemperamentKey) => {
    setResult(finalResult);
    Alert.alert('Результат', `${temperamentLabels[finalResult]} - ${temperamentDescriptions[finalResult]}`);
  };

  const handleAnswer = (temperament: TemperamentKey) => {
    const nextScores = { ...scores, [temperament]: scores[temperament] + 1 };
    setScores(nextScores);

    const nextIndex = questionIndex + 1;
    if (nextIndex >= questions.length) {
      const sorted = Object.entries(nextScores).sort((a, b) => b[1] - a[1]) as [TemperamentKey, number][];
      const [winner] = sorted;
      finishQuiz(winner[0]);
      setStarted(false);
      setQuestionIndex(0);
      return;
    }

    setQuestionIndex(nextIndex);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <ThemedView style={styles.card}>
        <ThemedText type="title" style={styles.title}>
          Тест на темперамент
        </ThemedText>

        {!started && !result && (
          <View style={styles.centeredBlock}>
            <ThemedText style={styles.description}>
              Натисніть «Старт», щоб відповісти на кілька запитань і дізнатися свій темперамент.
            </ThemedText>
            <Button title="Старт" onPress={startQuiz} />
          </View>
        )}

        {started && (
          <View style={styles.quizBlock}>
            <ThemedText type="subtitle" style={styles.questionCounter}>
              Питання {questionIndex + 1} з {questions.length}
            </ThemedText>
            <ThemedText style={styles.questionText}>
              {questions[questionIndex].text}
            </ThemedText>
            {questions[questionIndex].options.map((option) => (
              <View key={option.label} style={styles.optionButton}>
                <Button
                  title={option.label}
                  onPress={() => handleAnswer(option.temperament)}
                />
              </View>
            ))}
          </View>
        )}

        {result && (
          <View style={styles.resultBlock}>
            <ThemedText type="subtitle">Ваш тип темпераменту:</ThemedText>
            <ThemedText style={styles.resultTitle}>{temperamentLabels[result]}</ThemedText>
            <ThemedText style={styles.resultDescription}>{temperamentDescriptions[result]}</ThemedText>
            <Button title="Спробувати ще" onPress={startQuiz} />
          </View>
        )}
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: 'transparent',
    flexGrow: 1,
    justifyContent: 'center',
  },
  card: {
    borderRadius: 16,
    padding: 24,
    gap: 20,
    backgroundColor: '#ffffffa0',
    shadowColor: '#dbdbdb',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 6,
  },
  title: {
    textAlign: 'center',
  },
  description: {
    marginBottom: 16,
    textAlign: 'center',
  },
  centeredBlock: {
    gap: 16,
    alignItems: 'center',
  },
  quizBlock: {
    gap: 16,
  },
  questionCounter: {
    marginBottom: 8,
  },
  questionText: {
    fontSize: 18,
    marginBottom: 12,
  },
  optionButton: {
    marginBottom: 10,
  },
  resultBlock: {
    gap: 12,
  },
  resultTitle: {
    fontSize: 24,
    marginBottom: 8,
  },
  resultDescription: {
    marginBottom: 16,
  },
});
