import React, { forwardRef, useState } from 'react';
import classnames from 'classnames';
import { FiEye, FiEyeOff, FiSearch } from 'react-icons/fi';
import styles from './Input.module.css';

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /**
   * The label for the input field
   */
  label?: string;
  /**
   * Whether the field is required
   */
  required?: boolean;
  /**
   * The size of the input
   */
  size?: 'small' | 'medium' | 'large';
  /**
   * The visual state of the input
   */
  state?: 'default' | 'error' | 'success';
  /**
   * Helper text to display below the input
   */
  helperText?: string;
  /**
   * Icon to display on the left side of the input
   */
  leftIcon?: React.ReactNode;
  /**
   * Icon to display on the right side of the input
   */
  rightIcon?: React.ReactNode;
  /**
   * Whether the input should take up the full width of its container
   */
  fullWidth?: boolean;
  /**
   * Whether this is a textarea variant
   */
  multiline?: boolean;
  /**
   * Number of rows for textarea (only applies when multiline=true)
   */
  rows?: number;
}

export interface TextareaProps extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'size'> {
  /**
   * The label for the textarea field
   */
  label?: string;
  /**
   * Whether the field is required
   */
  required?: boolean;
  /**
   * The size of the textarea
   */
  size?: 'small' | 'medium' | 'large';
  /**
   * The visual state of the textarea
   */
  state?: 'default' | 'error' | 'success';
  /**
   * Helper text to display below the textarea
   */
  helperText?: string;
  /**
   * Whether the textarea should take up the full width of its container
   */
  fullWidth?: boolean;
}

/**
 * Input component for text input, with support for various states, sizes, and icons.
 * 
 * Supports text input, password input with visibility toggle, search input, and textarea variants.
 * Built with accessibility in mind and follows design system tokens.
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      required = false,
      size = 'medium',
      state = 'default',
      helperText,
      leftIcon,
      rightIcon,
      fullWidth = false,
      multiline = false,
      rows = 4,
      className,
      id,
      type = 'text',
      disabled,
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(false);
    const inputId = id || `input-${Math.random().toString(36).substring(2, 9)}`;
    
    const isPassword = type === 'password';
    const isSearch = type === 'search';
    const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

    const inputClasses = classnames(
      styles.input,
      styles[size],
      {
        [styles.error]: state === 'error',
        [styles.success]: state === 'success',
        [styles.hasLeftIcon]: leftIcon || isSearch,
        [styles.hasRightIcon]: rightIcon && !isPassword,
        [styles.hasRightIconButton]: isPassword,
        [styles.fullWidth]: fullWidth,
        [styles.textarea]: multiline,
      },
      className
    );

    const helperTextClasses = classnames(
      styles.helperText,
      {
        [styles.error]: state === 'error',
        [styles.success]: state === 'success',
      }
    );

    const togglePasswordVisibility = () => {
      setShowPassword(!showPassword);
    };

    const renderInput = () => {
      if (multiline) {
        return (
          <textarea
            ref={ref as React.Ref<HTMLTextAreaElement>}
            id={inputId}
            className={inputClasses}
            disabled={disabled}
            rows={rows}
            {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
          />
        );
      }

      return (
        <input
          ref={ref}
          type={inputType}
          id={inputId}
          className={inputClasses}
          disabled={disabled}
          {...props}
        />
      );
    };

    return (
      <div className={classnames(styles.inputWrapper, { [styles.fullWidth]: fullWidth })}>
        {label && (
          <label htmlFor={inputId} className={styles.label}>
            {label}
            {required && <span className={styles.required}>*</span>}
          </label>
        )}
        
        <div className={styles.inputContainer}>
          {(leftIcon || isSearch) && (
            <div className={styles.leftIcon}>
              {leftIcon || (isSearch && <FiSearch />)}
            </div>
          )}
          
          {renderInput()}
          
          {isPassword && (
            <button
              type="button"
              className={styles.rightIconButton}
              onClick={togglePasswordVisibility}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              tabIndex={-1}
            >
              {showPassword ? <FiEyeOff /> : <FiEye />}
            </button>
          )}
          
          {rightIcon && !isPassword && (
            <div className={styles.rightIcon}>
              {rightIcon}
            </div>
          )}
        </div>
        
        {helperText && (
          <div className={helperTextClasses}>
            {helperText}
          </div>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

/**
 * Textarea component for multi-line text input.
 * 
 * A specialized version of Input component optimized for longer text content.
 */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      required = false,
      size = 'medium',
      state = 'default',
      helperText,
      fullWidth = false,
      className,
      id,
      disabled,
      rows = 4,
      ...props
    },
    ref
  ) => {
    const inputId = id || `textarea-${Math.random().toString(36).substring(2, 9)}`;

    const textareaClasses = classnames(
      styles.input,
      styles.textarea,
      styles[size],
      {
        [styles.error]: state === 'error',
        [styles.success]: state === 'success',
        [styles.fullWidth]: fullWidth,
      },
      className
    );

    const helperTextClasses = classnames(
      styles.helperText,
      {
        [styles.error]: state === 'error',
        [styles.success]: state === 'success',
      }
    );

    return (
      <div className={classnames(styles.inputWrapper, { [styles.fullWidth]: fullWidth })}>
        {label && (
          <label htmlFor={inputId} className={styles.label}>
            {label}
            {required && <span className={styles.required}>*</span>}
          </label>
        )}
        
        <div className={styles.inputContainer}>
          <textarea
            ref={ref}
            id={inputId}
            className={textareaClasses}
            disabled={disabled}
            rows={rows}
            {...props}
          />
        </div>
        
        {helperText && (
          <div className={helperTextClasses}>
            {helperText}
          </div>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';