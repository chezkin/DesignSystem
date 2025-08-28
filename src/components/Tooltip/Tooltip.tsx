import React, { useState } from 'react';
import classnames from 'classnames';
import styles from './Tooltip.module.css';

export interface TooltipProps {
  /**
   * The content to display in the tooltip
   */
  content: string;
  /**
   * The element that triggers the tooltip
   */
  children: React.ReactElement;
  /**
   * The position of the tooltip relative to the trigger
   */
  placement?: 'top' | 'bottom' | 'left' | 'right';
  /**
   * The trigger for showing the tooltip
   */
  trigger?: 'hover' | 'click';
  /**
   * Additional CSS class name
   */
  className?: string;
}

/**
 * Tooltip component for displaying helpful information on hover or click.
 */
export const Tooltip: React.FC<TooltipProps> = ({
  content,
  children,
  placement = 'top',
  trigger = 'hover',
  className,
}) => {
  const [visible, setVisible] = useState(false);

  const handleMouseEnter = () => {
    if (trigger === 'hover') {
      setVisible(true);
    }
  };

  const handleMouseLeave = () => {
    if (trigger === 'hover') {
      setVisible(false);
    }
  };

  const handleClick = () => {
    if (trigger === 'click') {
      setVisible(!visible);
    }
  };

  const tooltipClasses = classnames(
    styles.tooltipContent,
    styles[placement],
    {
      [styles.visible]: visible,
    },
    className
  );

  const childProps = {
    onMouseEnter: handleMouseEnter,
    onMouseLeave: handleMouseLeave,
    onClick: handleClick,
  };

  return (
    <span className={styles.tooltip}>
      {React.cloneElement(children, childProps)}
      <div className={tooltipClasses} role="tooltip">
        {content}
        <div className={styles.arrow} />
      </div>
    </span>
  );
};

Tooltip.displayName = 'Tooltip';