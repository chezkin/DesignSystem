import React, { useState } from 'react';
import classnames from 'classnames';
import { FiChevronDown } from 'react-icons/fi';
import styles from './Accordion.module.css';

export interface AccordionItem {
  /**
   * Unique key for the accordion item
   */
  key: string;
  /**
   * The header text for the accordion item
   */
  title: string;
  /**
   * The content to display when expanded
   */
  content: React.ReactNode;
  /**
   * Whether this item is disabled
   */
  disabled?: boolean;
}

export interface AccordionProps {
  /**
   * Array of accordion items
   */
  items: AccordionItem[];
  /**
   * Whether multiple items can be open at once
   */
  multiple?: boolean;
  /**
   * Default open items (array of keys)
   */
  defaultOpenItems?: string[];
  /**
   * Additional CSS class name
   */
  className?: string;
}

/**
 * Accordion component for collapsible content sections.
 */
export const Accordion: React.FC<AccordionProps> = ({
  items,
  multiple = false,
  defaultOpenItems = [],
  className,
}) => {
  const [openItems, setOpenItems] = useState<string[]>(defaultOpenItems);

  const toggleItem = (key: string) => {
    const item = items.find(item => item.key === key);
    if (item?.disabled) return;

    setOpenItems(prev => {
      if (multiple) {
        return prev.includes(key)
          ? prev.filter(item => item !== key)
          : [...prev, key];
      } else {
        return prev.includes(key) ? [] : [key];
      }
    });
  };

  const accordionClasses = classnames(styles.accordion, className);

  return (
    <div className={accordionClasses}>
      {items.map((item) => {
        const isOpen = openItems.includes(item.key);
        const itemClasses = classnames(
          styles.accordionItem,
          {
            [styles.open]: isOpen,
          }
        );

        return (
          <div key={item.key} className={itemClasses}>
            <button
              className={styles.accordionHeader}
              onClick={() => toggleItem(item.key)}
              disabled={item.disabled}
              aria-expanded={isOpen}
              aria-controls={`accordion-content-${item.key}`}
              id={`accordion-header-${item.key}`}
            >
              <span>{item.title}</span>
              <FiChevronDown className={styles.accordionIcon} />
            </button>
            <div
              className={classnames(styles.accordionContent, {
                [styles.open]: isOpen,
              })}
              id={`accordion-content-${item.key}`}
              aria-labelledby={`accordion-header-${item.key}`}
              role="region"
            >
              {isOpen && (
                <div className={styles.accordionBody}>
                  {item.content}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

Accordion.displayName = 'Accordion';