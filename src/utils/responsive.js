/**
 * Responsive Dimensions helpers powered by react-native-size-matters.
 * Use the exported helpers directly ONLY when theme values (fonts/spacing)
 * do not cover your use-case.
 */

import { Dimensions } from 'react-native';
import {
  scale as sizeMattersScale,
  verticalScale as sizeMattersVerticalScale,
  moderateScale as sizeMattersModerateScale,
  moderateVerticalScale as sizeMattersModerateVerticalScale,
} from 'react-native-size-matters';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

/**
 * Width-based scaling (alias of size-matters scale)
 */
export const scale = (size) => sizeMattersScale(size);

/**
 * Height-based scaling (alias of size-matters verticalScale)
 */
export const verticalScale = (size) => sizeMattersVerticalScale(size);

/**
 * Horizontal scaling convenience alias (same as scale)
 */
export const horizontalScale = (size) => sizeMattersScale(size);

/**
 * Moderate scaling with configurable factor
 */
export const moderateScale = (size, factor = 0.5) =>
  sizeMattersModerateScale(size, factor);

/**
 * Moderate vertical scaling with configurable factor
 */
export const moderateVerticalScale = (size, factor = 0.5) =>
  sizeMattersModerateVerticalScale(size, factor);

/**
 * Font scaling helper (defaults to gentler factor for text)
 */
export const scaleFont = (size, factor = 0.3) =>
  sizeMattersModerateScale(size, factor);

export const moderateScaleFont = (size, factor = 0.3) =>
  sizeMattersModerateScale(size, factor);

/**
 * Backwards compatibility aliases
 */
export const widthPercentageToDP = scale;
export const heightPercentageToDP = verticalScale;
export const fontPercentageToDP = (size, factor = 0.3) =>
  sizeMattersModerateScale(size, factor);

/**
 * Get screen dimensions
 * @returns {Object} - { width, height }
 */
export const getScreenDimensions = () => {
  return {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
  };
};

/**
 * Check if device is tablet
 * Industry standard: 768px+ width = tablet
 * @returns {boolean} - True if tablet
 */
export const isTablet = () => {
  return SCREEN_WIDTH >= 768;
};

/**
 * Check if device is small screen
 * Industry standard: < 375px = small
 * @returns {boolean} - True if small screen
 */
export const isSmallScreen = () => {
  return SCREEN_WIDTH < 375;
};

/**
 * Check if device is large screen
 * Industry standard: > 414px = large
 * @returns {boolean} - True if large screen
 */
export const isLargeScreen = () => {
  return SCREEN_WIDTH > 414;
};

/**
 * Get responsive value based on screen size
 * Industry standard: Conditional values pattern
 * @param {Object} values - Object with small, medium, large, or tablet keys
 * @returns {any} - Responsive value
 */
export const getResponsiveValue = (values) => {
  if (isTablet() && values.tablet !== undefined) {
    return values.tablet;
  }
  if (isSmallScreen() && values.small !== undefined) {
    return values.small;
  }
  if (isLargeScreen() && values.large !== undefined) {
    return values.large;
  }
  return values.medium || values.default || values;
};

// Export default with all utilities
export default {
  // Core functions
  scale,
  scaleFont,
  verticalScale,
  horizontalScale,
  moderateScale,
  moderateScaleFont,
  
  // Screen info
  getScreenDimensions,
  isTablet,
  isSmallScreen,
  isLargeScreen,
  getResponsiveValue,
  // Aliases for compatibility
  widthPercentageToDP,
  heightPercentageToDP,
  fontPercentageToDP,
};

