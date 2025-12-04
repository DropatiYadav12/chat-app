import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
// import Ionicons from 'react-native-vector-icons/Ionicons';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { colors, fonts } from '../../theme';
import { scale, verticalScale, scaleFont } from '../../utils/responsive';

const DropdownComponent = ({
  data = [],
  placeholder = "Select item",
  searchPlaceholder = "Search...",
  value,
  onChange,
  leftIcon = "pricetag-outline",
  showCheckIcon = true,
  containerStyle,
  dropdownStyle,
}) => {
  const renderItem = item => (
    <View style={styles.item}>
      <Text style={styles.textItem}>{item.label}</Text>

      {showCheckIcon && item.value === value && (
        <Ionicons
          style={styles.icon}
          color={colors.black}
          name="checkmark"
          size={scale(18)}
        />
      )}
    </View>
  );

  return (
    <View style={[styles.container, containerStyle]}>
      <Dropdown
        style={[styles.dropdown, dropdownStyle]}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.selectedTextStyle}
        inputSearchStyle={styles.inputSearchStyle}
        iconStyle={styles.iconStyle}
        data={data}
        search
        maxHeight={scale(300)}
        labelField="label"
        valueField="value"
        placeholder={placeholder}
        searchPlaceholder={searchPlaceholder}
        value={value}
        onChange={item => onChange(item.value)}
        renderLeftIcon={() => (
          <Ionicons
            style={styles.icon}
            color={colors.black}
            name={leftIcon}
            size={scale(20)}
          />
        )}
        renderItem={renderItem}
      />
    </View>
  );
};

export default DropdownComponent;

const styles = StyleSheet.create({
  container: {
    marginVertical: verticalScale(10),
  },
  dropdown: {
    height: verticalScale(50),
    backgroundColor: colors.white,
    borderRadius: scale(10),
    paddingHorizontal: scale(12),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 1.2,
    elevation: 2,
  },

  item: {
    padding: scale(15),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  textItem: {
    flex: 1,
    fontSize: scaleFont(14),
    fontFamily: fonts.regular,
    color: colors.black,
  },

  placeholderStyle: {
    fontSize: scaleFont(14),
    fontFamily: fonts.regular,
    color: colors.greyText,
  },

  selectedTextStyle: {
    fontSize: scaleFont(14),
    fontFamily: fonts.medium,
    color: colors.black,
  },

  icon: {
    marginRight: scale(8),
  },

  iconStyle: {
    width: scale(20),
    height: scale(20),
  },

  inputSearchStyle: {
    height: verticalScale(40),
    fontSize: scaleFont(14),
    fontFamily: fonts.regular,
    color: colors.black,
  },
});
