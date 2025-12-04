import axios from 'axios';
import Toast from 'react-native-toast-message';
import Config from 'react-native-config';
import { store } from '../redux/store';
import { logout } from '../redux/authSlice';

// Base URL - Get from environment variables or use default
const BASE_URL = Config.BASE_URL;

// Create axios instance
const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    const state = store.getState();
    const token = state.auth?.token;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response) {
      // Handle specific status codes
      switch (error.response.status) {
        case 401:
          // Unauthorized - logout user
          store.dispatch(logout());
          Toast.show({
            type: 'error',
            text1: 'Session Expired',
            text2: 'Please login again',
          });
          break;
        case 403:
          Toast.show({
            type: 'error',
            text1: 'Access Denied',
            text2: 'You do not have permission to perform this action',
          });
          break;
        case 404:
          Toast.show({
            type: 'error',
            text1: 'Not Found',
            text2: 'The requested resource was not found',
          });
          break;
        case 500:
          Toast.show({
            type: 'error',
            text1: 'Server Error',
            text2: 'Something went wrong on the server',
          });
          break;
        default:
          const errorMessage =
            error.response?.data?.message ||
            error.response?.data?.error ||
            'An error occurred';
          Toast.show({
            type: 'error',
            text1: 'Error',
            text2: errorMessage,
          });
      }
    } else if (error.request) {
      // Network error
      Toast.show({
        type: 'error',
        text1: 'Network Error',
        text2: 'Please check your internet connection',
      });
    } else {
      // Something else happened
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: error.message || 'An unexpected error occurred',
      });
    }

    return Promise.reject(error);
  }
);

/**
 * Generic API call handler
 * @param {Function} apiCall - The axios API call function
 * @param {Object} options - Options for the API call
 * @param {boolean} options.showSuccessToast - Whether to show success toast (default: false)
 * @param {boolean} options.showErrorToast - Whether to show error toast (default: true)
 * @param {string} options.successMessage - Custom success message
 * @param {string} options.errorMessage - Custom error message
 * @returns {Promise} - The API response
 */
const handleApiCall = async (apiCall, options = {}) => {
  const {
    showSuccessToast = false,
    showErrorToast = true,
    successMessage,
    errorMessage,
  } = options;

  try {
    const response = await apiCall();

    if (showSuccessToast) {
      Toast.show({
        type: 'success',
        text1: 'Success',
        text2: successMessage || 'Operation completed successfully',
      });
    }

    return {
      success: true,
      data: response.data,
      status: response.status,
      message: response.data?.message || 'Success',
    };
  } catch (error) {
    // Error toast is handled by interceptor, but we can override it
    if (errorMessage && showErrorToast) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: errorMessage,
      });
    }

    return {
      success: false,
      error: error.response?.data || error.message,
      status: error.response?.status || null,
      message: error.response?.data?.message || error.message || 'An error occurred',
    };
  }
};

/**
 * GET request
 * @param {string} url - API endpoint
 * @param {Object} params - Query parameters
 * @param {Object} options - Additional options (showSuccessToast, showErrorToast, etc.)
 * @returns {Promise} - API response
 */
export const get = async (url, params = {}, options = {}) => {
  return handleApiCall(
    () => apiClient.get(url, { params }),
    options
  );
};

/**
 * POST request
 * @param {string} url - API endpoint
 * @param {Object} data - Request body data
 * @param {Object} options - Additional options (showSuccessToast, showErrorToast, etc.)
 * @returns {Promise} - API response
 */
export const post = async (url, data = {}, options = {}) => {
  return handleApiCall(
    () => apiClient.post(url, data),
    options
  );
};

/**
 * PUT request
 * @param {string} url - API endpoint
 * @param {Object} data - Request body data
 * @param {Object} options - Additional options (showSuccessToast, showErrorToast, etc.)
 * @returns {Promise} - API response
 */
export const put = async (url, data = {}, options = {}) => {
  return handleApiCall(
    () => apiClient.put(url, data),
    options
  );
};

/**
 * PATCH request
 * @param {string} url - API endpoint
 * @param {Object} data - Request body data
 * @param {Object} options - Additional options (showSuccessToast, showErrorToast, etc.)
 * @returns {Promise} - API response
 */
export const patch = async (url, data = {}, options = {}) => {
  return handleApiCall(
    () => apiClient.patch(url, data),
    options
  );
};

/**
 * DELETE request
 * @param {string} url - API endpoint
 * @param {Object} options - Additional options (showSuccessToast, showErrorToast, etc.)
 * @returns {Promise} - API response
 */
export const del = async (url, options = {}) => {
  return handleApiCall(
    () => apiClient.delete(url),
    options
  );
};

// Export delete as well for convenience
export const deleteRequest = del;

// Export the axios instance for custom use cases
export default apiClient;

