import React, { useState } from 'react';
import classnames from 'classnames';
import styles from './Tabs.module.css';

export interface TabItem {
  /**
   * Unique identifier for the tab
   */
  key: string;
  /**
   * Label to display in the tab
   */
  label: string;
  /**
   * Content to display in the tab panel
   */
  content: React.ReactNode;
  /**
   * Optional badge number to display next to the label
   */
  badge?: number;
  /**
   * Whether the tab is disabled
   */
  disabled?: boolean;
}

export interface TabsProps {
  /**
   * Array of tab items
   */
  items: TabItem[];
  /**
   * Currently active tab key
   */
  activeKey?: string;
  /**
   * Default active tab key
   */
  defaultActiveKey?: string;
  /**
   * Callback fired when tab changes
   */
  onChange?: (key: string) => void;
  /**
   * The visual variant of the tabs
   */
  variant?: 'underline' | 'pills';
  /**
   * Size of the tab panels
   */
  size?: 'small' | 'medium' | 'large';
  /**
   * Additional CSS class name
   */
  className?: string;
}

/**
 * Tabs component for organizing content into multiple sections.
 */
export const Tabs: React.FC<TabsProps> = ({
  items,
  activeKey,
  defaultActiveKey,
  onChange,
  variant = 'underline',
  size = 'medium',
  className,
}) => {
  const [internalActiveKey, setInternalActiveKey] = useState(
    defaultActiveKey || items[0]?.key
  );

  const currentActiveKey = activeKey ?? internalActiveKey;

  const handleTabClick = (key: string) => {
    const item = items.find(item => item.key === key);
    if (item?.disabled) return;

    if (!activeKey) {
      setInternalActiveKey(key);
    }
    if (onChange) {
      onChange(key);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent, key: string) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleTabClick(key);
    }
  };

  const activeItem = items.find(item => item.key === currentActiveKey);

  const tabListClasses = classnames(
    styles.tabList,
    {
      [styles.pills]: variant === 'pills',
      [styles.underline]: variant === 'underline',
    }
  );

  const tabPanelClasses = classnames(
    styles.tabPanel,
    {
      [styles.tabPanelSmall]: size === 'small',
      [styles.tabPanelLarge]: size === 'large',
    }
  );

  return (
    <div className={classnames(styles.tabsContainer, className)}>
      <div className={tabListClasses} role="tablist">
        {items.map((item) => {
          const isActive = item.key === currentActiveKey;
          const tabClasses = classnames(
            styles.tab,
            {
              [styles.tabActive]: isActive,
            }
          );

          return (
            <button
              key={item.key}
              className={tabClasses}
              role="tab"
              aria-selected={isActive}
              aria-controls={`tabpanel-${item.key}`}
              id={`tab-${item.key}`}
              disabled={item.disabled}
              onClick={() => handleTabClick(item.key)}
              onKeyDown={(event) => handleKeyDown(event, item.key)}
              tabIndex={isActive ? 0 : -1}
            >
              {item.label}
              {item.badge !== undefined && (
                <span className={styles.tabBadge}>{item.badge}</span>
              )}
            </button>
          );
        })}
      </div>
      
      {activeItem && (
        <div
          className={tabPanelClasses}
          role="tabpanel"
          id={`tabpanel-${activeItem.key}`}
          aria-labelledby={`tab-${activeItem.key}`}
        >
          {activeItem.content}
        </div>
      )}
    </div>
  );
};

Tabs.displayName = 'Tabs';