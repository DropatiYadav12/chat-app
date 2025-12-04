import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import BottomTabNavigator from './BottomTab';
import { SettingScreen } from '../screens';
import navigationStrings from '../utils/navigationManager/navigationStrings';


const Drawer = createDrawerNavigator();

const DrawerContent = ({ navigation }) => (
  <View style={styles.drawerContentContainer}>
    <TouchableOpacity onPress={() => navigation.navigate(navigationStrings.BottomTabNavigator)}>
      <Text style={styles.drawerItem}>Main Tabs</Text>
    </TouchableOpacity>

    <TouchableOpacity onPress={() => navigation.navigate(navigationStrings.SettingScreen)}>
      <Text style={styles.drawerItem}>Settings</Text>
    </TouchableOpacity>
  </View>
);

const DrawerNavigation = () => (
  <Drawer.Navigator
    screenOptions={{ headerShown: false }}
    drawerContent={(props) => <DrawerContent {...props} />}
  >
    <Drawer.Screen name={navigationStrings.BottomTabNavigator} component={BottomTabNavigator} />
    <Drawer.Screen name={navigationStrings.SettingScreen} component={SettingScreen} />
  </Drawer.Navigator>
);

export default DrawerNavigation;

const styles = StyleSheet.create({
  drawerContentContainer: {
    flex: 1,
    paddingTop: 20,
    paddingHorizontal: 15,
  },
  drawerItem: {
    padding: 16,
    fontSize: 18,
  },
});
