import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from '@expo/vector-icons/FontAwesome5';

import Home from '../pages/Home';
import Search from '../pages/Search';
import Favorites from '../pages/Favorites';
import Playlists from '../pages/Playlists';
import PlaylistDetail from '../pages/PlaylistDetail';
import AlbumDetail from '../pages/AlbumDetail';
import NowPlaying from '../pages/NowPlaying';
import CustomTabBar from './CustomTabBar';

import { colors } from '../theme/colors';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const TAB_ICONS = {
  Home: 'home',
  Search: 'search',
  Favorites: 'heart',
  Playlists: 'list',
};

function Tabs() {
  return (
    <Tab.Navigator
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.text,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          backgroundColor: colors.black,
          borderTopColor: colors.surfaceLight,
        },
        tabBarLabelStyle: { fontSize: 11 },
        tabBarIcon: ({ color, size }) => (
          <Icon
            name={TAB_ICONS[route.name]}
            size={size - 4}
            color={color}
            solid={route.name === 'Favorites'}
          />
        ),
      })}
    >
      <Tab.Screen name="Home" component={Home} options={{ title: 'Início' }} />
      <Tab.Screen
        name="Search"
        component={Search}
        options={{ title: 'Buscar' }}
      />
      <Tab.Screen
        name="Favorites"
        component={Favorites}
        options={{ title: 'Favoritos' }}
      />
      <Tab.Screen
        name="Playlists"
        component={Playlists}
        options={{ title: 'Playlists' }}
      />
    </Tab.Navigator>
  );
}

export default function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Tabs" component={Tabs} />
      <Stack.Screen
        name="NowPlaying"
        component={NowPlaying}
        options={{ presentation: 'modal', animation: 'slide_from_bottom' }}
      />
      <Stack.Screen name="AlbumDetail" component={AlbumDetail} />
      <Stack.Screen name="PlaylistDetail" component={PlaylistDetail} />
    </Stack.Navigator>
  );
}