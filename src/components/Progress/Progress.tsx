import React from 'react';
import classnames from 'classnames';
import styles from './Progress.module.css';

export interface ProgressProps {
  /**
   * The progress value (0-100)
   */
  value: number;
  /**
   * The size of the progress bar
   */
  size?: 'small' | 'medium' | 'large';
  /**
   * The color variant of the progress bar
   */
  variant?: 'primary' | 'success' | 'warning' | 'error';
  /**
   * Optional label to display above the progress bar
   */
  label?: string;
  /**
   * Whether to show the percentage value
   */
  showValue?: boolean;
  /**
   * Additional CSS class name
   */
  className?: string;
}

/**
 * Progress component for showing completion status.
 */
export const Progress: React.FC<ProgressProps> = ({
  value,
  size = 'medium',
  variant = 'primary',
  label,
  showValue = false,
  className,
}) => {
  const clampedValue = Math.min(Math.max(value, 0), 100);

  const containerClasses = classnames(styles.progressContainer, className);
  
  const barClasses = classnames(
    styles.progressBar,
    styles[size],
    {
      [styles.success]: variant === 'success',
      [styles.warning]: variant === 'warning',
      [styles.error]: variant === 'error',
    }
  );

  return (
    <div className={containerClasses}>
      {(label || showValue) && (
        <div className={styles.label}>
          {label && <span>{label}</span>}
          {showValue && <span>{Math.round(clampedValue)}%</span>}
        </div>
      )}
      <div className={barClasses} role="progressbar" aria-valuenow={clampedValue} aria-valuemin={0} aria-valuemax={100}>
        <div className={styles.progressFill} style={{ width: `${clampedValue}%` }} />
      </div>
    </div>
  );
};

Progress.displayName = 'Progress';

export interface SpinnerProps {
  /**
   * The size of the spinner
   */
  size?: 'small' | 'large';
  /**
   * Additional CSS class name
   */
  className?: string;
}

/**
 * Spinner component for loading states.
 */
export const Spinner: React.FC<SpinnerProps> = ({
  size = 'small',
  className,
}) => {
  const spinnerClasses = classnames(
    styles.spinner,
    {
      [styles.spinnerLarge]: size === 'large',
    },
    className
  );

  return <div className={spinnerClasses} role="status" aria-label="Loading" />;
};

Spinner.displayName = 'Spinner';