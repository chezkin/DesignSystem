import React from 'react';
import classnames from 'classnames';
import styles from './Card.module.css';

export interface CardProps {
  /**
   * The content of the card
   */
  children: React.ReactNode;
  /**
   * The visual variant of the card
   */
  variant?: 'default' | 'elevated' | 'outlined' | 'flat';
  /**
   * The padding size of the card
   */
  padding?: 'none' | 'small' | 'medium' | 'large';
  /**
   * Whether the card is clickable
   */
  clickable?: boolean;
  /**
   * Callback fired when the card is clicked
   */
  onClick?: () => void;
  /**
   * Additional CSS class name
   */
  className?: string;
}

/**
 * Card component for grouping related content.
 * 
 * Supports multiple variants, padding sizes, and can be made clickable.
 */
export const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  padding = 'medium',
  clickable = false,
  onClick,
  className,
}) => {
  const cardClasses = classnames(
    styles.card,
    {
      [styles.elevated]: variant === 'elevated',
      [styles.outlined]: variant === 'outlined',
      [styles.flat]: variant === 'flat',
      [styles.paddingNone]: padding === 'none',
      [styles.paddingSmall]: padding === 'small',
      [styles.paddingMedium]: padding === 'medium',
      [styles.paddingLarge]: padding === 'large',
      [styles.clickable]: clickable,
    },
    className
  );

  const handleClick = () => {
    if (clickable && onClick) {
      onClick();
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (clickable && onClick && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      onClick();
    }
  };

  return (
    <div
      className={cardClasses}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role={clickable ? 'button' : undefined}
      tabIndex={clickable ? 0 : undefined}
    >
      {children}
    </div>
  );
};

Card.displayName = 'Card';

// Card Header Component
export interface CardHeaderProps {
  /**
   * The title of the card
   */
  title: string;
  /**
   * Optional subtitle
   */
  subtitle?: string;
  /**
   * Actions to display on the right side
   */
  actions?: React.ReactNode;
  /**
   * Size of the header padding
   */
  size?: 'small' | 'medium' | 'large';
  /**
   * Additional CSS class name
   */
  className?: string;
}

export const CardHeader: React.FC<CardHeaderProps> = ({
  title,
  subtitle,
  actions,
  size = 'medium',
  className,
}) => {
  const headerClasses = classnames(
    styles.header,
    {
      [styles.headerSmall]: size === 'small',
      [styles.headerLarge]: size === 'large',
    },
    className
  );

  return (
    <div className={headerClasses}>
      <div className={styles.headerContent}>
        <h3 className={styles.headerTitle}>{title}</h3>
        {subtitle && <p className={styles.headerSubtitle}>{subtitle}</p>}
      </div>
      {actions && <div className={styles.headerActions}>{actions}</div>}
    </div>
  );
};

CardHeader.displayName = 'CardHeader';

// Card Body Component
export interface CardBodyProps {
  /**
   * The content of the card body
   */
  children: React.ReactNode;
  /**
   * Size of the body padding
   */
  size?: 'small' | 'medium' | 'large';
  /**
   * Whether to remove padding entirely
   */
  noPadding?: boolean;
  /**
   * Additional CSS class name
   */
  className?: string;
}

export const CardBody: React.FC<CardBodyProps> = ({
  children,
  size = 'medium',
  noPadding = false,
  className,
}) => {
  const bodyClasses = classnames(
    styles.body,
    {
      [styles.bodySmall]: size === 'small',
      [styles.bodyLarge]: size === 'large',
      [styles.bodyNoPadding]: noPadding,
    },
    className
  );

  return <div className={bodyClasses}>{children}</div>;
};

CardBody.displayName = 'CardBody';

// Card Footer Component
export interface CardFooterProps {
  /**
   * The content of the card footer
   */
  children: React.ReactNode;
  /**
   * Size of the footer padding
   */
  size?: 'small' | 'medium' | 'large';
  /**
   * Additional CSS class name
   */
  className?: string;
}

export const CardFooter: React.FC<CardFooterProps> = ({
  children,
  size = 'medium',
  className,
}) => {
  const footerClasses = classnames(
    styles.footer,
    {
      [styles.footerSmall]: size === 'small',
      [styles.footerLarge]: size === 'large',
    },
    className
  );

  return <div className={footerClasses}>{children}</div>;
};

CardFooter.displayName = 'CardFooter';

// Card Image Component
export interface CardImageProps {
  /**
   * The source URL for the image
   */
  src: string;
  /**
   * Alt text for the image
   */
  alt: string;
  /**
   * Position of the image
   */
  position?: 'top' | 'bottom';
  /**
   * Additional CSS class name
   */
  className?: string;
}

export const CardImage: React.FC<CardImageProps> = ({
  src,
  alt,
  position = 'top',
  className,
}) => {
  const containerClasses = classnames(
    styles.imageContainer,
    {
      [styles.imageTop]: position === 'top',
      [styles.imageBottom]: position === 'bottom',
    },
    className
  );

  return (
    <div className={containerClasses}>
      <img src={src} alt={alt} className={styles.image} />
    </div>
  );
};

CardImage.displayName = 'CardImage';