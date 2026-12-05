import React from 'react';
import { View } from 'react-native';
import { BottomTabBar } from '@react-navigation/bottom-tabs';

import MiniPlayer from '../components/MiniPlayer';
import { colors } from '../theme/colors';

export default function CustomTabBar(props) {
  const { navigation } = props;
  return (
    <View style={{ backgroundColor: colors.black }}>
      <MiniPlayer onPress={() => navigation.navigate('NowPlaying')} />
      <BottomTabBar {...props} />
    </View>
  );
}