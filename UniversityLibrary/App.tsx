import { NavigationContainer } from '@react-navigation/native';
import React, { Suspense } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { BookProvider } from './src/context/BookContext';
import { RootNavigator } from './src/navigation/RootNavigator';

export default function App() {
  return (
    <BookProvider>
      <NavigationContainer>
        <Suspense
          fallback={
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
              <ActivityIndicator size="large" />
            </View>
          }
        >
          <RootNavigator />
        </Suspense>
      </NavigationContainer>
    </BookProvider>
  );
}