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



const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
