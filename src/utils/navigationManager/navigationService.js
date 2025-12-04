import * as React from 'react';
import { StackActions } from '@react-navigation/native';
export const navigationRef = React.createRef();

export const navigate = (name, params) => {
  navigationRef.current?.navigate(name, params);
};

export const navigateGoBack = () => {
  navigationRef.current?.goBack();
};

export const resetNavigation = (name, index) => {
  navigationRef.current?.reset({
    index: index || 0,
    routes: [{ name }],
  })
};

export const getCurrentRoute = () => {
  return navigationRef.current?.getCurrentRoute();
};

export const replace = (name, params) => {
  if (navigationRef.current) {
    navigationRef.current.dispatch(
      StackActions.replace(name, params)
    );
  }
};

export const pop = (count = 1) => {
  if (navigationRef.current) {
    navigationRef.current.dispatch(StackActions.pop(count));
  } else {
    console.warn("navigationRef not ready");
  }
};

