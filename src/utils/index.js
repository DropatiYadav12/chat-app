import {
    navigationRef,
    navigate,
    navigateGoBack,
    resetNavigation,
    pop,
    replace,
    getCurrentRoute
} from './navigationManager/navigationService';

import navigationStrings from './navigationManager/navigationStrings';
import Images from "./images/images";
import SvgImages from "./images/svgImages";
import {encryptObjectData,decryptObjectData} from './encryption';

// Validation utilities
export * from './validation';

// Formatting utilities
export * from './formatting';

// Storage utilities
export * from './storage';

// Logger utilities
export * from './logger';

// Responsive utilities
export * from './responsive';

export {
    navigationRef,navigate,navigateGoBack,resetNavigation,pop,replace,getCurrentRoute,navigationStrings,
    Images, SvgImages,encryptObjectData,decryptObjectData
};