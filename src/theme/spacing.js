import { scale, verticalScale, horizontalScale, moderateScale } from '../utils/responsive';

/**
 * Responsive spacing values
 * Use these for consistent spacing across different screen sizes
 */
const spacing = {
  // Vertical spacing
  vertical: {
    xs: verticalScale(4),
    sm: verticalScale(8),
    md: verticalScale(16),
    lg: verticalScale(24),
    xl: verticalScale(32),
    xxl: verticalScale(48),
    xxxl: verticalScale(64),
  },
  
  // Horizontal spacing
  horizontal: {
    xs: horizontalScale(4),
    sm: horizontalScale(8),
    md: horizontalScale(16),
    lg: horizontalScale(24),
    xl: horizontalScale(32),
    xxl: horizontalScale(48),
    xxxl: horizontalScale(64),
  },
  
  // General spacing (uses width-based scaling)
  xs: scale(4),
  sm: scale(8),
  md: scale(16),
  lg: scale(24),
  xl: scale(32),
  xxl: scale(48),
  xxxl: scale(64),
  
  // Padding
  padding: {
    xs: scale(4),
    sm: scale(8),
    md: scale(16),
    lg: scale(24),
    xl: scale(32),
  },
  
  // Margin
  margin: {
    xs: scale(4),
    sm: scale(8),
    md: scale(16),
    lg: scale(24),
    xl: scale(32),
  },
  
  // Border radius (responsive)
  radius: {
    small: scale(4),
    medium: scale(8),
    large: scale(12),
    xlarge: scale(16),
    round: scale(9999),
  },
  
  // Icon sizes (responsive)
  icon: {
    small: scale(16),
    medium: scale(24),
    large: scale(32),
    xlarge: scale(48),
  },
};

export default spacing;

