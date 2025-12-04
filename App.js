// App.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import RootStack from './src/navigation/RootStack';
import { navigationRef } from './src/utils';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Provider } from 'react-redux';
import { store } from './src/redux/store';
import Toast from 'react-native-toast-message';
import { ErrorBoundary} from './src/components/index'

const App = () => {
  return (
    <ErrorBoundary>
      <Provider store={store}>
        <NavigationContainer ref={navigationRef}>
          <GestureHandlerRootView style={{ flex: 1 }}>
            <RootStack />
            <Toast />
          </GestureHandlerRootView>
        </NavigationContainer>
      </Provider>
    </ErrorBoundary>
  );
};

export default App;
