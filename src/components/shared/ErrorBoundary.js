import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors, fonts, spacing } from '../../theme';
import { logError } from '../../utils/logger';

/**
 * Error Boundary Component
 * Catches JavaScript errors anywhere in the child component tree
 */
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    // Log error to error reporting service
    logError('ErrorBoundary caught an error', { error, errorInfo });
    
    this.setState({
      error,
      errorInfo,
    });
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
  };

  render() {
    if (this.state.hasError) {
      const { fallback, showDetails = __DEV__ } = this.props;

      if (fallback) {
        return fallback(this.state.error, this.handleReset);
      }

      return (
        <View style={styles.container}>
          <View style={styles.content}>
            <Text style={styles.title}>Something went wrong</Text>
            <Text style={styles.message}>
              We're sorry for the inconvenience. Please try again.
            </Text>
            {showDetails && this.state.error && (
              <View style={styles.details}>
                <Text style={styles.detailsTitle}>Error Details:</Text>
                <Text style={styles.detailsText}>
                  {this.state.error.toString()}
                </Text>
                {this.state.errorInfo && (
                  <Text style={styles.detailsText}>
                    {this.state.errorInfo.componentStack}
                  </Text>
                )}
              </View>
            )}
            <TouchableOpacity style={styles.button} onPress={this.handleReset}>
              <Text style={styles.buttonText}>Try Again</Text>
            </TouchableOpacity>
          </View>
        </View>
      );
    }

    return this.props.children;
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.backgroundSecondary,
    paddingHorizontal: spacing.horizontal.md,
    paddingVertical: spacing.vertical.lg,
  },
  content: {
    alignItems: 'center',
    width: '100%',
    maxWidth: 420,
  },
  title: {
    fontSize: fonts.sizes.xl,
    lineHeight: fonts.lineHeights.xl,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.margin.sm,
    textAlign: 'center',
  },
  message: {
    fontSize: fonts.sizes.md,
    lineHeight: fonts.lineHeights.md,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.margin.lg,
  },
  details: {
    backgroundColor: colors.grayLight,
    padding: spacing.padding.md,
    borderRadius: spacing.radius.medium,
    marginBottom: spacing.margin.lg,
    width: '100%',
  },
  detailsTitle: {
    fontSize: fonts.sizes.sm,
    lineHeight: fonts.lineHeights.sm,
    fontWeight: '600',
    marginBottom: spacing.margin.xs,
    color: colors.text,
  },
  detailsText: {
    fontSize: fonts.sizes.xs,
    lineHeight: fonts.lineHeights.sm,
    color: colors.textSecondary,
    fontFamily: 'monospace',
  },
  button: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.padding.lg,
    paddingVertical: spacing.padding.sm,
    borderRadius: spacing.radius.medium,
  },
  buttonText: {
    color: colors.white,
    fontSize: fonts.sizes.md,
    lineHeight: fonts.lineHeights.md,
    fontWeight: '600',
  },
});

export default ErrorBoundary;

