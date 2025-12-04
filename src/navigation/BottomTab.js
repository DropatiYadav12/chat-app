/* eslint-disable react/no-unstable-nested-components */
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { HomeScreen, SettingScreen } from '../screens';
import navigationStrings from '../utils/navigationManager/navigationStrings';

const Tab = createBottomTabNavigator();

const BottomTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: 'gray',
        tabBarIcon: ({ color, size }) => {
          let iconName;
          switch (route.name) {
            case navigationStrings.HomeScreen:
              iconName = 'home-outline';
              break;
            case navigationStrings.SettingScreen:
              iconName = 'settings-outline';
              break;
            default:
              iconName = 'ellipse-outline';
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name={navigationStrings.HomeScreen} component={HomeScreen} />
      <Tab.Screen name={navigationStrings.SettingScreen} component={SettingScreen} />
    </Tab.Navigator>
  );
};

export default BottomTabNavigator;
