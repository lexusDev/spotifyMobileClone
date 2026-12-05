import React from 'react';

import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  NavigationContainer,
  DarkTheme,
} from '@react-navigation/native';

import { LibraryProvider } from './src/store/LibraryContext';
import { PlayerProvider } from './src/player/PlayerContext';
import RootNavigator from './src/navigation/RootNavigator';

import { colors } from './src/theme/colors';

const theme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: colors.highlight,
    background: colors.background,
    card: colors.surface,
    text: colors.text,
    border: colors.border,
    notification: colors.highlight,
  },
};

export default function App() {
  return (
    <SafeAreaProvider>
      <LibraryProvider>
        <PlayerProvider>
          <NavigationContainer theme={theme}>
            <StatusBar
              barStyle="light-content"
              backgroundColor={colors.black}
            />
            <RootNavigator />
          </NavigationContainer>
        </PlayerProvider>
      </LibraryProvider>
    </SafeAreaProvider>
  );
}