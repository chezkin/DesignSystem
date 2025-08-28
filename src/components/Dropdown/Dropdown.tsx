import React, { useState, useRef, useEffect } from 'react';
import classnames from 'classnames';
import { FiChevronDown } from 'react-icons/fi';
import styles from './Dropdown.module.css';

export interface DropdownOption {
  /**
   * The value of the option
   */
  value: string;
  /**
   * The label to display
   */
  label: string;
  /**
   * Whether the option is disabled
   */
  disabled?: boolean;
}

export interface DropdownProps {
  /**
   * Array of dropdown options
   */
  options: DropdownOption[];
  /**
   * The selected value
   */
  value?: string;
  /**
   * Default selected value
   */
  defaultValue?: string;
  /**
   * Placeholder text when no option is selected
   */
  placeholder?: string;
  /**
   * Whether the dropdown is disabled
   */
  disabled?: boolean;
  /**
   * Callback fired when selection changes
   */
  onChange?: (value: string) => void;
  /**
   * Additional CSS class name
   */
  className?: string;
}

/**
 * Dropdown component for selecting from a list of options.
 */
export const Dropdown: React.FC<DropdownProps> = ({
  options,
  value,
  defaultValue,
  placeholder = 'Select an option',
  disabled = false,
  onChange,
  className,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedValue, setSelectedValue] = useState(defaultValue || '');
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentValue = value ?? selectedValue;
  const selectedOption = options.find(option => option.value === currentValue);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleToggle = () => {
    if (!disabled) {
      setIsOpen(!isOpen);
    }
  };

  const handleSelect = (optionValue: string) => {
    const option = options.find(opt => opt.value === optionValue);
    if (option?.disabled) return;

    if (!value) {
      setSelectedValue(optionValue);
    }
    
    if (onChange) {
      onChange(optionValue);
    }
    
    setIsOpen(false);
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (disabled) return;

    switch (event.key) {
      case 'Enter':
      case ' ':
        event.preventDefault();
        setIsOpen(!isOpen);
        break;
      case 'Escape':
        setIsOpen(false);
        break;
      case 'ArrowDown':
        event.preventDefault();
        if (!isOpen) {
          setIsOpen(true);
        }
        break;
      case 'ArrowUp':
        event.preventDefault();
        if (!isOpen) {
          setIsOpen(true);
        }
        break;
    }
  };

  const dropdownClasses = classnames(
    styles.dropdown,
    {
      [styles.open]: isOpen,
    },
    className
  );

  const menuClasses = classnames(
    styles.dropdownMenu,
    {
      [styles.open]: isOpen,
    }
  );

  return (
    <div ref={dropdownRef} className={dropdownClasses}>
      <button
        className={styles.dropdownButton}
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-labelledby="dropdown-label"
      >
        <span>{selectedOption ? selectedOption.label : placeholder}</span>
        <FiChevronDown className={styles.dropdownIcon} />
      </button>
      
      <div className={menuClasses} role="listbox">
        {options.map((option) => (
          <button
            key={option.value}
            className={classnames(
              styles.dropdownItem,
              {
                [styles.selected]: option.value === currentValue,
              }
            )}
            onClick={() => handleSelect(option.value)}
            disabled={option.disabled}
            role="option"
            aria-selected={option.value === currentValue}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
};

Dropdown.displayName = 'Dropdown';