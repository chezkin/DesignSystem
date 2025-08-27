import React, { forwardRef } from 'react';
import classnames from 'classnames';
import { FiCheck, FiMinus } from 'react-icons/fi';
import styles from './Toggle.module.css';

// Switch Component
export interface SwitchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'onChange'> {
  /**
   * The label for the switch
   */
  label?: string;
  /**
   * The size of the switch
   */
  size?: 'small' | 'medium' | 'large';
  /**
   * Whether the switch is checked
   */
  checked?: boolean;
  /**
   * Callback fired when the switch is toggled
   */
  onChange?: (checked: boolean, event: React.ChangeEvent<HTMLInputElement>) => void;
}

/**
 * Switch component for boolean toggle interactions.
 * 
 * A modern toggle switch with smooth animations and accessibility features.
 */
export const Switch = forwardRef<HTMLInputElement, SwitchProps>(
  (
    {
      label,
      size = 'medium',
      checked = false,
      disabled = false,
      onChange,
      className,
      id,
      ...props
    },
    ref
  ) => {
    const switchId = id || `switch-${Math.random().toString(36).substring(2, 9)}`;

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      if (onChange) {
        onChange(event.target.checked, event);
      }
    };

    const switchClasses = classnames(
      styles.switch,
      styles[size],
      {
        [styles.checked]: checked,
      },
      className
    );

    const wrapperClasses = classnames(
      styles.switchWrapper,
      {
        [styles.disabled]: disabled,
      }
    );

    return (
      <label htmlFor={switchId} className={wrapperClasses}>
        <input
          ref={ref}
          type="checkbox"
          id={switchId}
          checked={checked}
          disabled={disabled}
          onChange={handleChange}
          style={{ position: 'absolute', opacity: 0, pointerEvents: 'none' }}
          {...props}
        />
        <div className={switchClasses} role="switch" aria-checked={checked}>
          <div className={styles.switchThumb} />
        </div>
        {label && (
          <span className={classnames(styles.switchLabel, { [styles.disabled]: disabled })}>
            {label}
          </span>
        )}
      </label>
    );
  }
);

Switch.displayName = 'Switch';

// Checkbox Component
export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'onChange'> {
  /**
   * The label for the checkbox
   */
  label?: string;
  /**
   * The size of the checkbox
   */
  size?: 'small' | 'medium' | 'large';
  /**
   * Whether the checkbox is in an indeterminate state
   */
  indeterminate?: boolean;
  /**
   * The visual state of the checkbox
   */
  state?: 'default' | 'error';
  /**
   * Whether the checkbox is checked
   */
  checked?: boolean;
  /**
   * Callback fired when the checkbox is toggled
   */
  onChange?: (checked: boolean, event: React.ChangeEvent<HTMLInputElement>) => void;
}

/**
 * Checkbox component for multi-select interactions.
 * 
 * Supports checked, unchecked, and indeterminate states with accessibility features.
 */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      label,
      size = 'medium',
      indeterminate = false,
      state = 'default',
      checked = false,
      disabled = false,
      onChange,
      className,
      id,
      ...props
    },
    ref
  ) => {
    const checkboxId = id || `checkbox-${Math.random().toString(36).substring(2, 9)}`;

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      if (onChange) {
        onChange(event.target.checked, event);
      }
    };

    const checkboxClasses = classnames(
      styles.checkbox,
      {
        [styles.checkboxSmall]: size === 'small',
        [styles.checkboxLarge]: size === 'large',
        [styles.checked]: checked && !indeterminate,
        [styles.indeterminate]: indeterminate,
        [styles.error]: state === 'error',
      },
      className
    );

    const wrapperClasses = classnames(
      styles.checkboxWrapper,
      {
        [styles.disabled]: disabled,
      }
    );

    return (
      <label htmlFor={checkboxId} className={wrapperClasses}>
        <input
          ref={ref}
          type="checkbox"
          id={checkboxId}
          checked={checked}
          disabled={disabled}
          onChange={handleChange}
          style={{ position: 'absolute', opacity: 0, pointerEvents: 'none' }}
          {...props}
        />
        <div className={checkboxClasses} role="checkbox" aria-checked={indeterminate ? 'mixed' : checked}>
          <div className={styles.checkboxIcon}>
            {indeterminate ? <FiMinus size={12} /> : <FiCheck size={12} />}
          </div>
        </div>
        {label && (
          <span className={classnames(styles.checkboxLabel, { [styles.disabled]: disabled })}>
            {label}
          </span>
        )}
      </label>
    );
  }
);

Checkbox.displayName = 'Checkbox';

// Radio Component
export interface RadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'onChange'> {
  /**
   * The label for the radio button
   */
  label?: string;
  /**
   * The size of the radio button
   */
  size?: 'small' | 'medium' | 'large';
  /**
   * The visual state of the radio button
   */
  state?: 'default' | 'error';
  /**
   * The value of the radio button
   */
  value: string;
  /**
   * Whether the radio button is checked
   */
  checked?: boolean;
  /**
   * Callback fired when the radio button is selected
   */
  onChange?: (value: string, event: React.ChangeEvent<HTMLInputElement>) => void;
}

/**
 * Radio button component for single-select interactions.
 * 
 * Should be used within a RadioGroup for proper behavior.
 */
export const Radio = forwardRef<HTMLInputElement, RadioProps>(
  (
    {
      label,
      size = 'medium',
      state = 'default',
      value,
      checked = false,
      disabled = false,
      onChange,
      className,
      id,
      ...props
    },
    ref
  ) => {
    const radioId = id || `radio-${value}-${Math.random().toString(36).substring(2, 9)}`;

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      if (onChange) {
        onChange(value, event);
      }
    };

    const radioClasses = classnames(
      styles.radio,
      {
        [styles.radioSmall]: size === 'small',
        [styles.radioLarge]: size === 'large',
        [styles.checked]: checked,
        [styles.error]: state === 'error',
      },
      className
    );

    const wrapperClasses = classnames(
      styles.radioWrapper,
      {
        [styles.disabled]: disabled,
      }
    );

    return (
      <label htmlFor={radioId} className={wrapperClasses}>
        <input
          ref={ref}
          type="radio"
          id={radioId}
          value={value}
          checked={checked}
          disabled={disabled}
          onChange={handleChange}
          style={{ position: 'absolute', opacity: 0, pointerEvents: 'none' }}
          {...props}
        />
        <div className={radioClasses} role="radio" aria-checked={checked}>
        </div>
        {label && (
          <span className={classnames(styles.radioLabel, { [styles.disabled]: disabled })}>
            {label}
          </span>
        )}
      </label>
    );
  }
);

Radio.displayName = 'Radio';

// RadioGroup Component
export interface RadioOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface RadioGroupProps {
  /**
   * The label for the radio group
   */
  label?: string;
  /**
   * Whether the field is required
   */
  required?: boolean;
  /**
   * The size of the radio buttons
   */
  size?: 'small' | 'medium' | 'large';
  /**
   * The visual state of the radio group
   */
  state?: 'default' | 'error';
  /**
   * The layout direction of the radio buttons
   */
  direction?: 'vertical' | 'horizontal';
  /**
   * The options for the radio group
   */
  options: RadioOption[];
  /**
   * The selected value
   */
  value?: string;
  /**
   * Helper text to display below the radio group
   */
  helperText?: string;
  /**
   * Whether the entire group is disabled
   */
  disabled?: boolean;
  /**
   * The name attribute for the radio group
   */
  name: string;
  /**
   * Callback fired when a radio button is selected
   */
  onChange?: (value: string) => void;
  /**
   * Additional CSS class name
   */
  className?: string;
}

/**
 * RadioGroup component for managing a group of radio buttons.
 * 
 * Provides a clean API for radio button groups with labels and validation states.
 */
export const RadioGroup: React.FC<RadioGroupProps> = ({
  label,
  required = false,
  size = 'medium',
  state = 'default',
  direction = 'vertical',
  options,
  value,
  helperText,
  disabled = false,
  name,
  onChange,
  className,
}) => {
  const handleChange = (selectedValue: string) => {
    if (onChange) {
      onChange(selectedValue);
    }
  };

  const groupClasses = classnames(
    styles.radioGroup,
    {
      [styles.horizontal]: direction === 'horizontal',
    },
    className
  );

  const helperTextClasses = classnames(
    styles.helperText,
    {
      [styles.error]: state === 'error',
    }
  );

  return (
    <div>
      {label && (
        <div className={styles.radioGroupLabel}>
          {label}
          {required && <span className={styles.required}>*</span>}
        </div>
      )}
      <div className={groupClasses} role="radiogroup" aria-labelledby={label ? undefined : 'radio-group'}>
        {options.map((option) => (
          <Radio
            key={option.value}
            label={option.label}
            value={option.value}
            size={size}
            state={state}
            checked={value === option.value}
            disabled={disabled || option.disabled}
            name={name}
            onChange={handleChange}
          />
        ))}
      </div>
      {helperText && (
        <div className={helperTextClasses}>
          {helperText}
        </div>
      )}
    </div>
  );
};

RadioGroup.displayName = 'RadioGroup';