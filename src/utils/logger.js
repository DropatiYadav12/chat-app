/**
 * Logger utility
 * Centralized logging with different log levels
 */

const LOG_LEVELS = {
  DEBUG: 'DEBUG',
  INFO: 'INFO',
  WARN: 'WARN',
  ERROR: 'ERROR',
};

const isDevelopment = __DEV__;

/**
 * Format log message with timestamp
 * @param {string} level - Log level
 * @param {string} message - Log message
 * @param {any} data - Additional data
 * @returns {string} - Formatted log message
 */
const formatLog = (level, message, data = null) => {
  const timestamp = new Date().toISOString();
  const logMessage = `[${timestamp}] [${level}] ${message}`;
  return { logMessage, data };
};

/**
 * Debug log
 * @param {string} message - Log message
 * @param {any} data - Additional data
 */
export const logDebug = (message, data = null) => {
  if (isDevelopment) {
    const { logMessage, data: logData } = formatLog(LOG_LEVELS.DEBUG, message, data);
    console.log(logMessage, logData || '');
  }
};

/**
 * Info log
 * @param {string} message - Log message
 * @param {any} data - Additional data
 */
export const logInfo = (message, data = null) => {
  if (isDevelopment) {
    const { logMessage, data: logData } = formatLog(LOG_LEVELS.INFO, message, data);
    console.info(logMessage, logData || '');
  }
};

/**
 * Warning log
 * @param {string} message - Log message
 * @param {any} data - Additional data
 */
export const logWarn = (message, data = null) => {
  const { logMessage, data: logData } = formatLog(LOG_LEVELS.WARN, message, data);
  console.warn(logMessage, logData || '');
};

/**
 * Error log
 * @param {string} message - Log message
 * @param {Error|any} error - Error object or data
 */
export const logError = (message, error = null) => {
  const { logMessage } = formatLog(LOG_LEVELS.ERROR, message);
  console.error(logMessage, error || '');
  
  // In production, you might want to send errors to a crash reporting service
  // Example: Sentry.captureException(error);
};

/**
 * Log API request
 * @param {string} method - HTTP method
 * @param {string} url - API URL
 * @param {any} data - Request data
 */
export const logApiRequest = (method, url, data = null) => {
  if (isDevelopment) {
    logDebug(`API ${method} ${url}`, data);
  }
};

/**
 * Log API response
 * @param {string} method - HTTP method
 * @param {string} url - API URL
 * @param {any} response - Response data
 */
export const logApiResponse = (method, url, response = null) => {
  if (isDevelopment) {
    logDebug(`API ${method} ${url} Response`, response);
  }
};

/**
 * Log API error
 * @param {string} method - HTTP method
 * @param {string} url - API URL
 * @param {any} error - Error data
 */
export const logApiError = (method, url, error = null) => {
  logError(`API ${method} ${url} Error`, error);
};

export default {
  debug: logDebug,
  info: logInfo,
  warn: logWarn,
  error: logError,
  apiRequest: logApiRequest,
  apiResponse: logApiResponse,
  apiError: logApiError,
};

