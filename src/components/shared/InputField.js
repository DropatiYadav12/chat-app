import React, { useState, useEffect } from 'react';
import { TextInput, Text, View, StyleSheet, TouchableOpacity } from 'react-native';
import { colors, fonts } from '../../theme';

import {
  scale,
  verticalScale,
  scaleFont,
} from '../../utils/responsive';

const InputField = ({
  leftRightText,
  textInput,
  label,
  value,
  onChangeText,
  placeholder,
  placeholderTextColor,
  secureTextEntry,
  errorMessage,
  style,
  inputContainerStyle,
  labelStyle,
  editable = true,
  maxLength,
  leftIcon,
  rightIcon,
  keyboardType,
  rightIconStyle,
  disabledTextInput,
  autoCapitalize = 'none',
  rightIconPress,
}) => {

  const [inputValue, setInputValue] = useState(value || '');

  useEffect(() => {
    setInputValue(value || '');
  }, [value]);

  return (
    <View style={[styles.container, style]}>
      <View
        style={[
          styles.inputContainer,
          inputContainerStyle,
          {
            minHeight: label ? verticalScale(55) : verticalScale(48),
            borderColor: errorMessage ? colors.error : colors.gray,
          },
        ]}
      >
        {label && (
          <Text style={[styles.labelInside, labelStyle]}>
            {label}
          </Text>
        )}

        <View style={styles.inputRow}>

          {leftIcon && (
            <View style={styles.iconWrapper}>
              {typeof leftIcon === 'string' ? (
                <Text style={[styles.iconText, leftRightText]}>{leftIcon}</Text>
              ) : leftIcon}
            </View>
          )}

          <TextInput
            autoCapitalize={autoCapitalize}
            value={value}
            onChangeText={onChangeText}
            placeholder={placeholder}
            placeholderTextColor={placeholderTextColor || colors.gray}
            secureTextEntry={secureTextEntry}
            style={[
              styles.textInput,
              textInput,
              editable ? {} : disabledTextInput,
            ]}
            editable={editable}
            maxLength={maxLength}
            keyboardType={keyboardType}
          />

          {rightIcon && (
            <TouchableOpacity onPress={rightIconPress} disabled={!rightIconPress}>
              <View style={[styles.iconWrapper, rightIconStyle]}>
                {typeof rightIcon === 'string' ? (
                  <Text style={[styles.iconText, leftRightText]}>{rightIcon}</Text>
                ) : rightIcon}
              </View>
            </TouchableOpacity>
          )}
        </View>
      </View>

    
      <Text style={styles.errorText}>
        {errorMessage || ' '}
      </Text>

    </View>
  );
};

const styles = StyleSheet.create({
  container: {},

  inputContainer: {
    // marginTop:scale(6),
    backgroundColor: colors.white,
    borderRadius: scale(8),
    borderWidth: 1,
    paddingHorizontal: scale(10),
    paddingVertical: scale(8),
    justifyContent: 'center',
  },

  labelInside: {
    fontSize: scaleFont(16),
    color: colors.darkGrey,
    fontFamily: fonts.regular,
    marginLeft: scale(4),
    marginTop: verticalScale(4),
  },

  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  textInput: {
    flex: 1,
    fontSize: scaleFont(16),
    fontFamily: fonts.medium,
    color: colors.black1,
    paddingVertical: 0,
    includeFontPadding: false,
  },

  iconWrapper: {
    marginHorizontal: scale(4),
  },

  errorText: {
    color: colors.error,
    fontSize: scaleFont(12),
    fontFamily: fonts.regular,
    marginTop: verticalScale(3),
  },

  iconText: {
    borderRadius: scale(15),
    paddingHorizontal: scale(10),
    paddingVertical: scale(4),
    fontSize: scaleFont(14),
    color: colors.white,
    fontFamily: fonts.regular,
    fontWeight: '500',
    backgroundColor: colors.textSecondary,
  },
});

export default InputField;
