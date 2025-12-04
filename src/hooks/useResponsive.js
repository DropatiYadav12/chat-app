import { useState, useEffect } from 'react';
import { Dimensions } from 'react-native';
import {
  scale,
  scaleFont,
  verticalScale,
  horizontalScale,
  moderateScale,
  moderateScaleFont,
  isTablet,
  isSmallScreen,
  isLargeScreen,
  getScreenDimensions,
} from '../utils/responsive';

/**
 * Custom hook for responsive values
 * @returns {Object} - Responsive utility functions and screen info
 */
export const useResponsive = () => {
  const [dimensions, setDimensions] = useState(getScreenDimensions());

  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', ({ window }) => {
      setDimensions({ width: window.width, height: window.height });
    });

    return () => subscription?.remove();
  }, []);

  return {
    // Screen info
    width: dimensions.width,
    height: dimensions.height,
    isTablet: isTablet(),
    isSmallScreen: isSmallScreen(),
    isLargeScreen: isLargeScreen(),
    
    // Scale functions
    scale,
    scaleFont,
    verticalScale,
    horizontalScale,
    moderateScale,
    moderateScaleFont,
  };
};

export default useResponsive;

