import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { Button, ButtonGroup, Card } from 'react-native-elements';

const Stack = createStackNavigator();

const quizData = [
  {
    prompt: "Which planet is known as the Red Planet?",
    type: "multiple-choice",
    choices: ["Mars", "Jupiter", "Venus", "Saturn"],
    correct: 0
  },
  {
  prompt: "Select the primary colors (Multiple Answer):",
    type: "multiple-answer",
    choices: ["Red", "Green", "Blue", "Yellow"],
    correct: [0, 2]
  },
  {
    prompt: "The Great Wall of China is visible from the Moon.",
    type: "true-false",
    choices: ["True", "False"],
    correct: 1
  }
];

export const Question = ({ route, navigation }) => {
  const { data, index, userAnswers = [] } = route.params;
  const currentQuestion = data[index];
  const [selectedIndexes, setSelectedIndexes] = useState([]);

  const handleUpdateSelection = (selectedIndex) => {
    if (currentQuestion.type === 'multiple-answer') {
      const currentSet = [...selectedIndexes];
      if (currentSet.includes(selectedIndex)) {
        setSelectedIndexes(currentSet.filter(i => i !== selectedIndex));
      } else {
        setSelectedIndexes([...currentSet, selectedIndex].sort());
      }
    } else {
      setSelectedIndexes([selectedIndex]);
    }
  };

  const handleNext = () => {
    // Determine if the answer is correct
    let isCorrect = false;
    if (currentQuestion.type === 'multiple-answer') {
      isCorrect = JSON.stringify(selectedIndexes) === JSON.stringify(currentQuestion.correct);
    } else {
      isCorrect = selectedIndexes[0] === currentQuestion.correct;
    }

    const updatedAnswers = [...userAnswers, { 
      question: currentQuestion.prompt, 
      correct: isCorrect,
      selected: selectedIndexes,
      actualCorrect: currentQuestion.correct,
      choices: currentQuestion.choices
    }];

    if (index < data.length - 1) {
      navigation.push('Question', {
        data,
        index: index + 1,
        userAnswers: updatedAnswers
      });
    } else {
      navigation.navigate('Summary', { results: updatedAnswers });
    }
  };

  return (
    <View style={styles.container}>
      <Card>
        <Card.Title>{`Question ${index + 1}`}</Card.Title>
        <Card.Divider />
        <Text style={styles.prompt}>{currentQuestion.prompt}</Text>
        <ButtonGroup
          testID="choices"
          buttons={currentQuestion.choices}
          selectMultiple={currentQuestion.type === 'multiple-answer'}
          selectedIndexes={selectedIndexes}
          onPress={handleUpdateSelection}
          vertical
          containerStyle={styles.buttonGroup}
        />
        <Button
          testID="next-question"
          title={index === data.length - 1 ? "Finish" : "Next Question"}
          onPress={handleNext}
          disabled={selectedIndexes.length === 0}
          containerStyle={styles.nextBtn}
        />
      </Card>
    </View>
  );
};

export const Summary = ({ route }) => {
  const { results } = route.params;
  const score = results.filter(r => r.correct).length;

  return (
    <ScrollView style={styles.container}>
      <Card>
        <Card.Title h4>Quiz Results</Card.Title>
        <Text testID="total" style={styles.scoreText}>
          Total Score: {score} / {results.length}
        </Text>
        <Card.Divider />
        {results.map((res, i) => (
          <View key={i} style={styles.resultItem}>
            <Text style={styles.resultPrompt}>{res.question}</Text>
            {res.choices.map((choice, idx) => {
              const isSelected = res.selected.includes(idx);
              const isCorrectChoice = Array.isArray(res.actualCorrect) 
                ? res.actualCorrect.includes(idx) 
                : res.actualCorrect === idx;

              let textStyle = styles.choiceBase;
              if (isSelected && isCorrectChoice) textStyle = styles.correctBold;
              if (isSelected && !isCorrectChoice) textStyle = styles.incorrectStrike;

              return (
                <Text key={idx} style={textStyle}>
                  - {choice} {isCorrectChoice ? "✓" : ""}
                </Text>
              );
            })}
          </View>
        ))}
      </Card>
    </ScrollView>
  );
};

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Question">
        <Stack.Screen 
          name="Question" 
          component={Question} 
          initialParams={{ data: quizData, index: 0 }}
        />
        <Stack.Screen name="Summary" component={Summary} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', paddingVertical: 20 },
  prompt: { fontSize: 18, marginBottom: 20, textAlign: 'center' },
  buttonGroup: { marginBottom: 20, minHeight: 150 },
  nextBtn: { marginTop: 10 },
  scoreText: { textAlign: 'center', fontSize: 22, fontWeight: 'bold', marginBottom: 15 },
  resultItem: { marginBottom: 20 },
  resultPrompt: { fontWeight: 'bold', fontSize: 16, marginBottom: 5 },
  choiceBase: { fontSize: 14, color: '#555' },
  correctBold: { fontWeight: 'bold', color: 'green', fontSize: 14 },
  incorrectStrike: { textDecorationLine: 'line-through', color: 'red', fontSize: 14 }
});