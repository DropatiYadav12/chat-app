import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { colors } from '../../theme';

/**
 * Loading component
 * @param {Object} props
 * @param {boolean} props.visible - Whether to show loading
 * @param {string} props.size - Size of indicator ('small' | 'large')
 * @param {string} props.color - Color of indicator
 * @param {string} props.overlay - Whether to show overlay background
 */
const Loading = ({
  visible = true,
  size = 'large',
  color = colors.primary,
  overlay = true,
}) => {
  if (!visible) return null;

  return (
    <View style={[styles.container, overlay && styles.overlay]}>
      <ActivityIndicator size={size} color={color} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 9999,
  },
  overlay: {
    backgroundColor: colors.overlay,
  },
});

export default Loading;

