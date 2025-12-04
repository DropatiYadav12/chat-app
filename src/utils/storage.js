/**
 * AsyncStorage utility functions
 * Wrapper around AsyncStorage for easier usage
 * 
 * Note: Install @react-native-async-storage/async-storage if not already installed
 * npm install @react-native-async-storage/async-storage
 */

// Try to import AsyncStorage, fallback to a mock if not available
let AsyncStorage;
try {
  AsyncStorage = require('@react-native-async-storage/async-storage');
} catch (error) {
  console.warn('AsyncStorage not found. Please install @react-native-async-storage/async-storage');
  // Mock AsyncStorage for development
  AsyncStorage = {
    setItem: async () => {},
    getItem: async () => null,
    removeItem: async () => {},
    clear: async () => {},
    getAllKeys: async () => [],
    multiGet: async () => [],
  };
}

/**
 * Store data in AsyncStorage
 * @param {string} key - Storage key
 * @param {any} value - Value to store (will be stringified)
 * @returns {Promise<boolean>} - Success status
 */
export const storeData = async (key, value) => {
  try {
    const jsonValue = JSON.stringify(value);
    await AsyncStorage.setItem(key, jsonValue);
    return true;
  } catch (error) {
    console.error('Error storing data:', error);
    return false;
  }
};

/**
 * Get data from AsyncStorage
 * @param {string} key - Storage key
 * @returns {Promise<any|null>} - Stored value or null
 */
export const getData = async (key) => {
  try {
    const jsonValue = await AsyncStorage.getItem(key);
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (error) {
    console.error('Error getting data:', error);
    return null;
  }
};

/**
 * Remove data from AsyncStorage
 * @param {string} key - Storage key
 * @returns {Promise<boolean>} - Success status
 */
export const removeData = async (key) => {
  try {
    await AsyncStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error('Error removing data:', error);
    return false;
  }
};

/**
 * Clear all data from AsyncStorage
 * @returns {Promise<boolean>} - Success status
 */
export const clearAll = async () => {
  try {
    await AsyncStorage.clear();
    return true;
  } catch (error) {
    console.error('Error clearing storage:', error);
    return false;
  }
};

/**
 * Get all keys from AsyncStorage
 * @returns {Promise<Array<string>>} - Array of keys
 */
export const getAllKeys = async () => {
  try {
    return await AsyncStorage.getAllKeys();
  } catch (error) {
    console.error('Error getting all keys:', error);
    return [];
  }
};

/**
 * Get multiple items from AsyncStorage
 * @param {Array<string>} keys - Array of keys
 * @returns {Promise<Object>} - Object with key-value pairs
 */
export const getMultiple = async (keys) => {
  try {
    const values = await AsyncStorage.multiGet(keys);
    const result = {};
    values.forEach(([key, value]) => {
      result[key] = value != null ? JSON.parse(value) : null;
    });
    return result;
  } catch (error) {
    console.error('Error getting multiple items:', error);
    return {};
  }
};

// Storage keys constants
export const STORAGE_KEYS = {
  AUTH_TOKEN: '@auth_token',
  USER_DATA: '@user_data',
  APP_SETTINGS: '@app_settings',
  THEME: '@theme',
  LANGUAGE: '@language',
};

