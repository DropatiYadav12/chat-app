import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { colors, spacing } from '../theme';
import { moderateScale } from '../utils/responsive';

/**
 * Card component
 * @param {Object} props
 * @param {React.ReactNode} props.children - Card content
 * @param {Function} props.onPress - Function to call when card is pressed
 * @param {Object} props.style - Additional styles
 * @param {boolean} props.elevated - Whether to show elevation/shadow
 */
const Card = ({ children, onPress, style, elevated = true }) => {
  const Container = onPress ? TouchableOpacity : View;

  return (
    <Container
      style={[styles.card, elevated && styles.elevated, style]}
      onPress={onPress}
      activeOpacity={onPress ? 0.7 : 1}
    >
      {children}
    </Container>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: spacing.radius.medium,
    padding: spacing.padding.md,
    marginVertical: spacing.margin.sm,
  },
  elevated: {
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: moderateScale(2, 0.3),
    },
    shadowOpacity: 0.08,
    shadowRadius: moderateScale(4, 0.3),
    elevation: 4,
  },
});

export default Card;

