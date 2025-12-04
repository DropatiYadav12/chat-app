import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, fonts, spacing } from '../../theme';

/**
 * Alert component
 * @param {Object} props
 * @param {string} props.type - Alert type ('success' | 'error' | 'warning' | 'info')
 * @param {string} props.title - Alert title
 * @param {string} props.message - Alert message
 * @param {Function} props.onClose - Function to call when closing
 * @param {boolean} props.visible - Whether alert is visible
 */
const ALERT_VARIANTS = {
  success: {
    backgroundColor: 'rgba(76, 175, 80, 0.12)',
    borderColor: colors.success,
    textColor: colors.success,
  },
  error: {
    backgroundColor: 'rgba(244, 67, 54, 0.12)',
    borderColor: colors.error,
    textColor: colors.error,
  },
  warning: {
    backgroundColor: 'rgba(255, 152, 0, 0.12)',
    borderColor: colors.warning,
    textColor: colors.warning,
  },
  info: {
    backgroundColor: 'rgba(33, 150, 243, 0.12)',
    borderColor: colors.info,
    textColor: colors.info,
  },
};

const Alert = ({ type = 'info', title, message, onClose, visible = true }) => {
  if (!visible) return null;

  const alertStyles = ALERT_VARIANTS[type] || ALERT_VARIANTS.info;

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: alertStyles.backgroundColor,
          borderColor: alertStyles.borderColor,
        },
      ]}
    >
      <View style={styles.content}>
        {title && (
          <Text style={[styles.title, { color: alertStyles.textColor }]}>
            {title}
          </Text>
        )}
        {message && (
          <Text style={[styles.message, { color: alertStyles.textColor }]}>
            {message}
          </Text>
        )}
      </View>
      {onClose && (
        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
          <Text style={[styles.closeButtonText, { color: alertStyles.textColor }]}>
            ×
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingVertical: spacing.padding.sm,
    paddingHorizontal: spacing.padding.md,
    borderRadius: spacing.radius.medium,
    borderWidth: 1,
    marginVertical: spacing.margin.sm,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: fonts.sizes.md,
    lineHeight: fonts.lineHeights.md,
    fontWeight: '600',
    marginBottom: spacing.margin.xs,
  },
  message: {
    fontSize: fonts.sizes.sm,
    lineHeight: fonts.lineHeights.sm,
  },
  closeButton: {
    width: spacing.icon.small,
    height: spacing.icon.small,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: spacing.margin.xs,
  },
  closeButtonText: {
    fontSize: fonts.sizes.lg,
    lineHeight: fonts.lineHeights.lg,
    fontWeight: '700',
  },
});

export default Alert;

