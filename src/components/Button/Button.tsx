import React, { forwardRef } from 'react';
import classnames from 'classnames';
import styles from './Button.module.css';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * The visual style variant of the button
   */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive';
  /**
   * The size of the button
   */
  size?: 'small' | 'medium' | 'large';
  /**
   * Whether the button should take up the full width of its container
   */
  fullWidth?: boolean;
  /**
   * Whether the button is in a loading state
   */
  loading?: boolean;
  /**
   * Icon to display before the button text
   */
  leftIcon?: React.ReactNode;
  /**
   * Icon to display after the button text
   */
  rightIcon?: React.ReactNode;
  /**
   * Whether this is an icon-only button (no text)
   */
  iconOnly?: boolean;
  /**
   * The content of the button
   */
  children?: React.ReactNode;
}

/**
 * Button component for user interactions.
 * 
 * Supports multiple variants, sizes, loading states, and icon placement.
 * Built with accessibility in mind and follows design system tokens.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'medium',
      fullWidth = false,
      loading = false,
      leftIcon,
      rightIcon,
      iconOnly = false,
      disabled,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const classes = classnames(
      styles.button,
      styles[variant],
      styles[size],
      {
        [styles.fullWidth]: fullWidth,
        [styles.loading]: loading,
        [styles.iconOnly]: iconOnly,
      },
      className
    );

    const isDisabled = disabled || loading;

    return (
      <button
        ref={ref}
        className={classes}
        disabled={isDisabled}
        aria-disabled={isDisabled}
        {...props}
      >
        {loading && <span className={styles.spinner} aria-hidden="true" />}
        {leftIcon && !loading && (
          <span aria-hidden="true">{leftIcon}</span>
        )}
        {children && !iconOnly && (
          <span>{children}</span>
        )}
        {iconOnly && !loading && (
          <span aria-hidden="true">{children}</span>
        )}
        {rightIcon && !loading && (
          <span aria-hidden="true">{rightIcon}</span>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';