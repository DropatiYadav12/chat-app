import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, fonts, spacing } from '../theme';
import { navigate, navigationStrings } from '../utils';
import { Button, DropdownComponent, CheckboxComponent } from '../components/index';

const HomeScreen = () => {
  const [selected, setSelected] = useState([]);
  const [isChecked, setIsChecked] = useState(false);

  const data = [
    { label: 'Item 1', value: '1' },
    { label: 'Item 2', value: '2' },
    { label: 'Item 3', value: '3' },
    { label: 'Item 4', value: '4' },
    { label: 'Item 5', value: '5' },
    { label: 'Item 6', value: '6' },
    { label: 'Item 7', value: '7' },
    { label: 'Item 8', value: '8' },
  ];

  const handleNavigation = () => {
    navigate(navigationStrings.Skeleton)
  }
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Home</Text>
      <Text style={styles.description}>
        You are now signed in. Start building your awesome app from here.
      </Text>

      <Text style={{ marginBottom: 20, fontSize: 16 }}>Select Country</Text>

      <DropdownComponent
        data={data}
        value={selected}
        onChange={val => setSelected(val)}
        leftIcon="list-outline"
      />

      <CheckboxComponent
        value={isChecked}
        onChange={setIsChecked}
      />
      <Button onPress={handleNavigation} title='Skeleton' />
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    paddingHorizontal: spacing.horizontal.md,
    paddingTop: spacing.vertical.lg,
  },
  heading: {
    fontSize: fonts.sizes.xl,
    lineHeight: fonts.lineHeights.xl,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.margin.sm,
  },
  description: {
    fontSize: fonts.sizes.md,
    lineHeight: fonts.lineHeights.md,
    color: colors.textSecondary,
  },
});