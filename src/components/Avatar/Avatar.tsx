import React, { useState } from 'react';
import classnames from 'classnames';
import { FiUser } from 'react-icons/fi';
import styles from './Avatar.module.css';

export interface AvatarProps {
  /**
   * The source URL for the avatar image
   */
  src?: string;
  /**
   * Alt text for the avatar image
   */
  alt?: string;
  /**
   * Initials to display when no image is provided
   */
  initials?: string;
  /**
   * The size of the avatar
   */
  size?: 'small' | 'medium' | 'large' | 'extra-large';
  /**
   * The shape of the avatar
   */
  shape?: 'circular' | 'square';
  /**
   * Status indicator
   */
  status?: 'online' | 'away' | 'busy' | 'offline';
  /**
   * Whether the avatar is clickable
   */
  clickable?: boolean;
  /**
   * Callback fired when the avatar is clicked
   */
  onClick?: () => void;
  /**
   * Additional CSS class name
   */
  className?: string;
}

/**
 * Avatar component for displaying user profile pictures, initials, or fallback icons.
 * 
 * Supports images, initials, status indicators, and multiple sizes/shapes.
 */
export const Avatar: React.FC<AvatarProps> = ({
  src,
  alt,
  initials,
  size = 'medium',
  shape = 'circular',
  status,
  clickable = false,
  onClick,
  className,
}) => {
  const [imageError, setImageError] = useState(false);

  const avatarClasses = classnames(
    styles.avatar,
    {
      [styles.small]: size === 'small',
      [styles.medium]: size === 'medium',
      [styles.large]: size === 'large',
      [styles.extraLarge]: size === 'extra-large',
      [styles.circular]: shape === 'circular',
      [styles.square]: shape === 'square',
      [styles.clickable]: clickable,
    },
    className
  );

  const handleImageError = () => {
    setImageError(true);
  };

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

  const renderContent = () => {
    if (src && !imageError) {
      return (
        <img
          src={src}
          alt={alt}
          className={styles.image}
          onError={handleImageError}
        />
      );
    }

    if (initials) {
      return <span>{initials}</span>;
    }

    return <FiUser className={styles.fallbackIcon} />;
  };

  const statusIndicator = status && (
    <div
      className={classnames(
        styles.statusIndicator,
        {
          [styles.statusOnline]: status === 'online',
          [styles.statusAway]: status === 'away',
          [styles.statusBusy]: status === 'busy',
          [styles.statusOffline]: status === 'offline',
        }
      )}
    />
  );

  return (
    <div
      className={avatarClasses}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role={clickable ? 'button' : undefined}
      tabIndex={clickable ? 0 : undefined}
      aria-label={alt}
    >
      {renderContent()}
      {statusIndicator}
    </div>
  );
};

Avatar.displayName = 'Avatar';

export interface AvatarGroupProps {
  /**
   * Array of avatar props for each member
   */
  members: AvatarProps[];
  /**
   * Maximum number of avatars to show before showing "+X more"
   */
  max?: number;
  /**
   * Size of all avatars in the group
   */
  size?: 'small' | 'medium' | 'large' | 'extra-large';
  /**
   * Additional CSS class name
   */
  className?: string;
}

/**
 * AvatarGroup component for displaying multiple avatars in a stacked layout.
 * 
 * Automatically handles overflow with a "+X more" indicator.
 */
export const AvatarGroup: React.FC<AvatarGroupProps> = ({
  members,
  max = 4,
  size = 'medium',
  className,
}) => {
  const visibleMembers = members.slice(0, max);
  const remainingCount = members.length - max;

  const groupClasses = classnames(styles.group, className);

  return (
    <div className={groupClasses}>
      {visibleMembers.map((member, index) => (
        <Avatar
          key={index}
          {...member}
          size={size}
          className={classnames(styles.groupMember, member.className)}
        />
      ))}
      {remainingCount > 0 && (
        <div
          className={classnames(
            styles.avatar,
            styles.moreIndicator,
            styles.groupMember,
            {
              [styles.small]: size === 'small',
              [styles.medium]: size === 'medium',
              [styles.large]: size === 'large',
              [styles.extraLarge]: size === 'extra-large',
              [styles.circular]: true,
            }
          )}
        >
          +{remainingCount}
        </div>
      )}
    </div>
  );
};

AvatarGroup.displayName = 'AvatarGroup';