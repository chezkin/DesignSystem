import React from 'react';
import classnames from 'classnames';
import { FiCheckCircle, FiXCircle, FiAlertTriangle, FiInfo, FiX } from 'react-icons/fi';
import styles from './Toast.module.css';

export interface ToastProps {
  /**
   * The title of the toast
   */
  title: string;
  /**
   * Optional description text
   */
  description?: string;
  /**
   * The variant of the toast
   */
  variant?: 'success' | 'error' | 'warning' | 'info';
  /**
   * Whether the toast can be dismissed
   */
  dismissible?: boolean;
  /**
   * Callback fired when the toast is dismissed
   */
  onDismiss?: () => void;
  /**
   * Additional CSS class name
   */
  className?: string;
}

/**
 * Toast component for displaying notifications and feedback messages.
 * 
 * Supports multiple variants and can be made dismissible.
 */
export const Toast: React.FC<ToastProps> = ({
  title,
  description,
  variant = 'info',
  dismissible = true,
  onDismiss,
  className,
}) => {
  const toastClasses = classnames(
    styles.toast,
    {
      [styles.success]: variant === 'success',
      [styles.error]: variant === 'error',
      [styles.warning]: variant === 'warning',
      [styles.info]: variant === 'info',
    },
    className
  );

  const getIcon = () => {
    const iconProps = { size: 20 };
    const iconClass = classnames(
      styles.icon,
      {
        [styles.iconSuccess]: variant === 'success',
        [styles.iconError]: variant === 'error',
        [styles.iconWarning]: variant === 'warning',
        [styles.iconInfo]: variant === 'info',
      }
    );

    switch (variant) {
      case 'success':
        return <FiCheckCircle className={iconClass} {...iconProps} />;
      case 'error':
        return <FiXCircle className={iconClass} {...iconProps} />;
      case 'warning':
        return <FiAlertTriangle className={iconClass} {...iconProps} />;
      case 'info':
      default:
        return <FiInfo className={iconClass} {...iconProps} />;
    }
  };

  return (
    <div className={toastClasses}>
      {getIcon()}
      <div className={styles.content}>
        <p className={styles.title}>{title}</p>
        {description && <p className={styles.description}>{description}</p>}
      </div>
      {dismissible && (
        <button
          type="button"
          className={styles.closeButton}
          onClick={onDismiss}
          aria-label="Dismiss notification"
        >
          <FiX size={16} />
        </button>
      )}
    </div>
  );
};

Toast.displayName = 'Toast';