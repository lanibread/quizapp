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
