import { scaleFont, moderateScaleFont } from '../utils/responsive';

const fonts = {
  // Font families
  regular: 'System',
  medium: 'System',
  bold: 'System',
  light: 'System',
  
  // Responsive font sizes
  sizes: {
    xs: scaleFont(10),
    sm: scaleFont(12),
    md: scaleFont(14),
    lg: scaleFont(16),
    xl: scaleFont(18),
    xxl: scaleFont(24),
    xxxl: scaleFont(32),
  },
  
  // Font weights
  weights: {
    light: '300',
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
  
  // Line heights (responsive)
  lineHeights: {
    xs: moderateScaleFont(14),
    sm: moderateScaleFont(16),
    md: moderateScaleFont(20),
    lg: moderateScaleFont(24),
    xl: moderateScaleFont(28),
    xxl: moderateScaleFont(32),
    xxxl: moderateScaleFont(40),
  },
};

export default fonts;

