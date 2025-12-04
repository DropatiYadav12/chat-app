import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import CheckBox from '@react-native-community/checkbox';

const CheckboxComponent = ({
  value = false,
  onChange = () => {},
  label = '',
  disabled = false,
  containerStyle = {},
  labelStyle = {},
  tintColors = { true: '#007bff', false: '#999' }
}) => {
  return (
    <TouchableOpacity 
      style={[styles.container, containerStyle]} 
      onPress={() => !disabled && onChange(!value)}
      activeOpacity={0.8}
      disabled={disabled}
    >
      <CheckBox
        value={value}
        onValueChange={onChange}
        disabled={disabled}
        tintColors={tintColors}
      />

      {label ? <Text style={[styles.label, labelStyle]}>{label}</Text> : null}
    </TouchableOpacity>
  );
};

export default CheckboxComponent;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
  },
  label: {
    marginLeft: 8,
    fontSize: 14,
    color: '#333'
  }
});
