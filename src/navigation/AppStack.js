import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import DrawerNavigation from './DrawerNavigation';
import navigationStrings from '../utils/navigationManager/navigationStrings';
import { SettingScreen ,Skeleton} from '../screens';

const Stack = createStackNavigator();

const AppStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen
      name={navigationStrings.DrawerNavigation}
      component={DrawerNavigation}
    />
      <Stack.Screen
      name={navigationStrings.SettingScreen}
      component={SettingScreen}
    />
     <Stack.Screen
      name={navigationStrings.Skeleton}
      component={Skeleton}
    />
  </Stack.Navigator>
);

export default AppStack;
