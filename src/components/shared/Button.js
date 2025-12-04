import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { colors, fonts, spacing } from '../../theme';
import { scale } from '../../utils/responsive';

/**
 * Button component
 * @param {Object} props
 * @param {string} props.title - Button text
 * @param {Function} props.onPress - Function to call when pressed
 * @param {boolean} props.loading - Whether button is in loading state
 * @param {boolean} props.disabled - Whether button is disabled
 * @param {string} props.variant - Button variant ('primary' | 'secondary' | 'outline')
 * @param {Object} props.style - Additional styles
 */
const Button = ({
  title,
  onPress,
  loading = false,
  disabled = false,
  variant = 'primary',
  style,
  ...props
}) => {
  const getButtonStyle = () => {
    const baseStyle = [styles.button, style];
    
    if (variant === 'outline') {
      baseStyle.push(styles.buttonOutline);
    } else if (variant === 'secondary') {
      baseStyle.push(styles.buttonSecondary);
    } else {
      baseStyle.push(styles.buttonPrimary);
    }
    
    if (disabled || loading) {
      baseStyle.push(styles.buttonDisabled);
    }
    
    return baseStyle;
  };

  const getTextStyle = () => {
    const baseStyle = [styles.buttonText];
    
    if (variant === 'outline') {
      baseStyle.push(styles.buttonTextOutline);
    } else if (variant === 'secondary') {
      baseStyle.push(styles.buttonTextSecondary);
    }
    
    return baseStyle;
  };

  return (
    <TouchableOpacity
      style={getButtonStyle()}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
      {...props}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === 'outline' ? colors.primary : colors.white}
        />
      ) : (
        <Text style={getTextStyle()}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: spacing.padding.sm,
    paddingHorizontal: spacing.padding.lg,
    borderRadius: spacing.radius.medium,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: scale(48),
  },
  buttonPrimary: {
    backgroundColor: colors.primary,
  },
  buttonSecondary: {
    backgroundColor: colors.secondary,
  },
  buttonOutline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.primary,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    fontSize: fonts.sizes.md,
    lineHeight: fonts.lineHeights.md,
    fontWeight: '600',
    color: colors.white,
  },
  buttonTextOutline: {
    color: colors.primary,
  },
  buttonTextSecondary: {
    color: colors.white,
  },
});

export default Button;

