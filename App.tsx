import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppNavigator } from './src/navigation/AppNavigator';
import { TaskProvider } from './src/context/TaskContext';

export default function App() {
  return (
    <SafeAreaProvider>
      <TaskProvider>
        <AppNavigator />
        <StatusBar style="auto" />
      </TaskProvider>
    </SafeAreaProvider>
  );
}
