import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';
import { useDispatch } from 'react-redux';
import Toast from 'react-native-toast-message';
import { login } from '../redux/authSlice';
import { Button, InputField } from '../components/index'
import { colors, fonts, spacing } from '../theme';

const LoginScreen = () => {
  const dispatch = useDispatch();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    dispatch(login());
    Toast.show({
      type: 'success',
      text1: 'Login Successful 🎉',
      text2: 'Welcome back!',
      position: 'top',
      visibilityTime: 3000,
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome back 👋</Text>
      <Text style={styles.subtitle}>Sign in to continue</Text>
      <InputField
        label={"jndjj"}
        placeholder="name@company.com"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
        errorMessage={"qsdkjnjnkj"}
      />

      <InputField
      rightIcon={"judsj"}
       label={'name'}
        placeholder="••••••••"
        // secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <Button title="Login" onPress={handleLogin} style={styles.loginButton} />
    </View>

  );
};

export default LoginScreen;

const styles = StyleSheet.create({

  flex: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: spacing.horizontal.md,
    paddingTop: spacing.vertical.xl,
  },
  title: {
    fontSize: fonts.sizes.xxl,
    lineHeight: fonts.lineHeights.xxl,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.margin.xs,
  },
  subtitle: {
    fontSize: fonts.sizes.md,
    lineHeight: fonts.lineHeights.md,
    color: colors.textSecondary,
    marginBottom: spacing.margin.xl,
  },
  loginButton: {
    marginBottom: spacing.margin.xl,
  },
});
