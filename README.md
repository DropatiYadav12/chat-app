# React Native Boilerplate

A comprehensive, production-ready React Native boilerplate with all the essential features and best practices for building scalable mobile applications.

## 🚀 Features

### Core Features
- ✅ **React Native 0.82.1** - Latest stable version
- ✅ **Redux Toolkit** - State management
- ✅ **React Navigation** - Navigation (Stack, Tab, Drawer)
- ✅ **Axios** - HTTP client with interceptors
- ✅ **Toast Messages** - User feedback
- ✅ **Environment Configuration** - Multi-environment support (dev, uat, prod)
- ✅ **Error Boundary** - Error handling
- ✅ **TypeScript Support** - Type safety (optional)

### API & Services
- ✅ **Reusable API Service** - GET, POST, PUT, PATCH, DELETE methods
- ✅ **Automatic Token Injection** - Auth token in all requests
- ✅ **Error Handling** - Centralized error handling with toast messages
- ✅ **Request/Response Interceptors** - Automatic token management
- ✅ **Network Error Handling** - Graceful network error handling

### Utilities
- ✅ **Validation** - Email, phone, password, URL validation
- ✅ **Formatting** - Currency, date, phone number formatting
- ✅ **Storage** - AsyncStorage wrapper
- ✅ **Logger** - Centralized logging utility
- ✅ **Encryption** - Data encryption/decryption utilities

### UI Components
- ✅ **Button** - Reusable button component
- ✅ **InputField** - Form input component
- ✅ **Loading** - Loading indicator
- ✅ **Modal** - Modal component
- ✅ **Card** - Card component
- ✅ **Alert** - Alert component
- ✅ **ErrorBoundary** - Error boundary component

### Custom Hooks
- ✅ **useDebounce** - Debounce values
- ✅ **useAsync** - Handle async operations
- ✅ **usePrevious** - Get previous value

### Theme & Styling
- ✅ **Theme System** - Centralized colors and fonts
- ✅ **Consistent Design** - Pre-defined color palette
- ✅ **Responsive Dimensions** - Responsive sizing utilities

## 📁 Project Structure

```
RNBoilerplate/
├── src/
│   ├── assets/              # Images, fonts, SVG files
│   ├── components/          # Reusable components
│   │   └── shared/         # Shared UI components
│   ├── constants/          # App-wide constants
│   ├── hooks/              # Custom React hooks
│   ├── navigation/         # Navigation configuration
│   ├── redux/             # Redux store and slices
│   ├── screens/           # Screen components
│   ├── services/          # API services
│   ├── styles/            # Global styles
│   ├── theme/             # Theme configuration
│   └── utils/             # Utility functions
├── android/               # Android native code
├── ios/                   # iOS native code
├── scripts/               # Setup and utility scripts
│   └── setup.js          # Project rename script
└── App.js                 # Root component
```

## 🛠️ Installation

### Prerequisites
- Node.js >= 20
- React Native development environment set up
- Android Studio / Xcode

### Steps

1. **Use this template to create your new repository**
   - Click the "Use this template" button on GitHub
   - Create a new repository with your desired name
   - Clone your new repository:
   ```bash
   git clone <your-new-repository-url>
   cd <your-project-name>
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run Setup Script (Rename Project)**
   ```bash
   npm run setup
   ```
   This interactive script will:
   - Prompt you for your new app name
   - Ask for your custom bundle ID (e.g., com.yourcompany.appname)
   - Create a backup of your project (recommended)
   - Update all configuration files automatically
   - Rename iOS and Android project files
   - Update package names across the entire project

   ## 📌 Important Note:
   After renaming the project, delete package-lock.json and run npm install again.
   This ensures all dependencies regenerate correctly using the new project name.

4. **iOS Setup (macOS only)**
   ```bash
   cd ios
   bundle install
   bundle exec pod install
   cd ..
   ```

5. **Configure Environment Variables**
   - `.env.dev`, `.env.uat`, `.env.prod`
   - Update the API URLs and other configuration

6. **Clean Build (After Setup)**
   ```bash
   # Clean node modules and reinstall
   rm -rf node_modules && npm install
   
   # Clean iOS build
   cd ios && pod deintegrate && pod install && cd ..
   
   # Clean Android build
   cd android && ./gradlew clean && cd ..
   
   # Clear Metro cache
   npx react-native start --reset-cache
   ```

## 🚀 Running the App

### Development
```bash
# Start Metro bundler
npm start

# Run on Android (Dev)
npx react-native run-android --mode=devDebug

# Run on Android (UAT)
npx react-native run-android --mode=uatDebug

# Run on Android (Production)
npx react-native run-android --mode=prodDebug

# Run on iOS
npm run ios
```

### Building Release APK
```bash
# Build Dev Release
cd android && gradlew assembleDevRelease

# Build UAT Release
cd android && gradlew assembleUatRelease

# Build Production Release
cd android && gradlew assembleProdRelease
```

## 📝 Code Structure Guidelines

1. **Components**: Place reusable components in `src/components/shared/`
2. **Screens**: Place screen components in `src/screens/`
3. **Services**: Place API services in `src/services/`
4. **Utils**: Place utility functions in `src/utils/`
5. **Constants**: Place app-wide constants in `src/constants/`
6. **Hooks**: Place custom hooks in `src/hooks/`


## 📦 Dependencies

### Core
- react: 19.1.1
- react-native: 0.82.1
- @reduxjs/toolkit: ^2.10.1
- react-redux: ^9.2.0

### Navigation
- @react-navigation/native: ^7.1.19
- @react-navigation/stack: ^7.6.1
- @react-navigation/bottom-tabs: ^7.7.2
- @react-navigation/drawer: ^7.7.1

### API & Network
- axios: ^1.13.2
- react-native-config: ^1.5.5

### UI & Utilities
- react-native-toast-message: ^2.3.3
- react-native-svg: ^15.15.0
- crypto-js: ^4.2.0
- react-native-size-matters: ^0.4.2

### Dev Dependencies
- fs-extra: ^11.2.0
- inquirer: ^8.2.6
- replace-in-file: ^7.0.1

