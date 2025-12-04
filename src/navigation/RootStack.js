import React, { useEffect, useState } from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import AppStack from './AppStack';
import { LoginScreen, SplashScreen } from '../screens';
import navigationStrings from '../utils/navigationManager/navigationStrings';
import { useSelector } from 'react-redux';

const Stack = createStackNavigator();

const RootStack = () => {
  const [isLoading, setIsLoading] = useState(true);
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen
          name={navigationStrings.SplashScreen}
          component={SplashScreen}
        />
      </Stack.Navigator>
    );
  }

  if (!isLoggedIn) {
    return (
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen
          name={navigationStrings.LoginScreen}
          component={LoginScreen}
        />
      </Stack.Navigator>
    );
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name={navigationStrings.AppStack}
        component={AppStack}
      />
    </Stack.Navigator>
  );
};

export default RootStack;
