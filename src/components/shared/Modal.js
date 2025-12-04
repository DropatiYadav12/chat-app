import React from 'react';
import {
  Modal as RNModal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TouchableWithoutFeedback,
} from 'react-native';
import { colors, fonts, spacing } from '../../theme';

/**
 * Custom Modal component
 * @param {Object} props
 * @param {boolean} props.visible - Whether modal is visible
 * @param {Function} props.onClose - Function to call when closing
 * @param {React.ReactNode} props.children - Modal content
 * @param {string} props.title - Modal title
 * @param {boolean} props.showCloseButton - Whether to show close button
 * @param {boolean} props.closeOnBackdrop - Whether to close on backdrop press
 */
const Modal = ({
  visible,
  onClose,
  children,
  title,
  showCloseButton = true,
  closeOnBackdrop = true,
}) => {
  return (
    <RNModal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback
        onPress={closeOnBackdrop ? onClose : undefined}
      >
        <View style={styles.overlay}>
          <TouchableWithoutFeedback onPress={(e) => e.stopPropagation()}>
            <View style={styles.container}>
              {title && (
                <View style={styles.header}>
                  <Text style={styles.title}>{title}</Text>
                  {showCloseButton && (
                    <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                      <Text style={styles.closeButtonText}>×</Text>
                    </TouchableOpacity>
                  )}
                </View>
              )}
              <View style={styles.content}>{children}</View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </RNModal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.horizontal.md,
  },
  container: {
    backgroundColor: colors.white,
    borderRadius: spacing.radius.large,
    width: '100%',
    maxWidth: 520,
    maxHeight: '80%',
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.padding.md,
    paddingVertical: spacing.padding.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: {
    fontSize: fonts.sizes.lg,
    lineHeight: fonts.lineHeights.lg,
    fontWeight: '700',
    color: colors.text,
    flex: 1,
  },
  closeButton: {
    width: spacing.icon.medium,
    height: spacing.icon.medium,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: spacing.margin.xs,
  },
  closeButtonText: {
    fontSize: fonts.sizes.xl,
    lineHeight: fonts.lineHeights.xl,
    color: colors.text,
  },
  content: {
    paddingHorizontal: spacing.padding.md,
    paddingVertical: spacing.padding.sm,
  },
});

export default Modal;

