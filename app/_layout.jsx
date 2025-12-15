// app/_layout.jsx

import React from 'react';
import { Stack } from 'expo-router';
import { Provider } from 'react-redux';
import { store } from '../src/redux/store'; // ⚠️ Check this path is correct

function RootLayout() {
  return (
    <Stack>
      {/* Index (Home Screen) */}
      <Stack.Screen name="index" options={{ title: 'Today' }} /> 
      {/* Create Habit Screen */}
      <Stack.Screen name="create" options={{ title: 'New Habit' }} /> 
    </Stack>
  );
}

// Wrap the app in the Redux Provider
export default function Layout() {
  return (
    <Provider store={store}>
      <RootLayout />
    </Provider>
  );
}