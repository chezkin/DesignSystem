import React from 'react';
import classnames from 'classnames';
import { FiX } from 'react-icons/fi';
import styles from './Badge.module.css';

export interface BadgeProps {
  /**
   * The content of the badge
   */
  children: React.ReactNode;
  /**
   * The visual variant of the badge
   */
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'outline' | 'outline-primary';
  /**
   * The size of the badge
   */
  size?: 'small' | 'medium' | 'large';
  /**
   * Whether the badge is removable (shows X button)
   */
  removable?: boolean;
  /**
   * Callback fired when the remove button is clicked
   */
  onRemove?: () => void;
  /**
   * Show a colored dot indicator
   */
  dot?: boolean;
  /**
   * Color of the dot (if dot is enabled)
   */
  dotColor?: 'primary' | 'success' | 'warning' | 'error';
  /**
   * Whether this is a numerical badge (optimized for numbers)
   */
  numerical?: boolean;
  /**
   * Additional CSS class name
   */
  className?: string;
  /**
   * Inline styles
   */
  style?: React.CSSProperties;
}

/**
 * Badge component for labels, status indicators, and tags.
 * 
 * Supports multiple variants, sizes, and can be made removable.
 * Perfect for tags, status indicators, and notification counts.
 */
export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'secondary',
  size = 'medium',
  removable = false,
  onRemove,
  dot = false,
  dotColor = 'primary',
  numerical = false,
  className,
  style,
}) => {
  const badgeClasses = classnames(
    styles.badge,
    styles[size],
    {
      [styles.primary]: variant === 'primary',
      [styles.secondary]: variant === 'secondary',
      [styles.success]: variant === 'success',
      [styles.warning]: variant === 'warning',
      [styles.error]: variant === 'error',
      [styles.outline]: variant === 'outline',
      [styles.outlinePrimary]: variant === 'outline-primary',
      [styles.removable]: removable,
      [styles.numerical]: numerical,
    },
    className
  );

  const handleRemove = (event: React.MouseEvent) => {
    event.stopPropagation();
    if (onRemove) {
      onRemove();
    }
  };

  return (
    <span className={badgeClasses} style={style}>
      {dot && (
        <span 
          className={classnames(
            styles.dot,
            {
              [styles.dotPrimary]: dotColor === 'primary',
              [styles.dotSuccess]: dotColor === 'success',
              [styles.dotWarning]: dotColor === 'warning',
              [styles.dotError]: dotColor === 'error',
            }
          )} 
        />
      )}
      <span>{children}</span>
      {removable && (
        <button
          type="button"
          className={styles.removeButton}
          onClick={handleRemove}
          aria-label="Remove"
        >
          <FiX size={12} />
        </button>
      )}
    </span>
  );
};

Badge.displayName = 'Badge';