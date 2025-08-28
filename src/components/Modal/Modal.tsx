import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import classnames from 'classnames';
import { FiX } from 'react-icons/fi';
import styles from './Modal.module.css';

export interface ModalProps {
  /**
   * Whether the modal is open
   */
  open: boolean;
  /**
   * Callback fired when the modal should be closed
   */
  onClose: () => void;
  /**
   * The title of the modal
   */
  title?: string;
  /**
   * The content of the modal
   */
  children: React.ReactNode;
  /**
   * The size of the modal
   */
  size?: 'small' | 'medium' | 'large' | 'full-screen';
  /**
   * Whether clicking the overlay closes the modal
   */
  closeOnOverlayClick?: boolean;
  /**
   * Whether the modal can be closed
   */
  closable?: boolean;
  /**
   * Additional CSS class name
   */
  className?: string;
}

/**
 * Modal component for displaying content in an overlay.
 */
export const Modal: React.FC<ModalProps> = ({
  open,
  onClose,
  title,
  children,
  size = 'medium',
  closeOnOverlayClick = true,
  closable = true,
  className,
}) => {
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && closable) {
        onClose();
      }
    };

    if (open) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [open, closable, onClose]);

  if (!open) return null;

  const handleOverlayClick = (event: React.MouseEvent) => {
    if (event.target === event.currentTarget && closeOnOverlayClick && closable) {
      onClose();
    }
  };

  const modalClasses = classnames(
    styles.modal,
    {
      [styles.small]: size === 'small',
      [styles.medium]: size === 'medium',
      [styles.large]: size === 'large',
      [styles.fullScreen]: size === 'full-screen',
    },
    className
  );

  const modalContent = (
    <div className={styles.overlay} onClick={handleOverlayClick}>
      <div className={modalClasses} role="dialog" aria-modal="true" aria-labelledby={title ? 'modal-title' : undefined}>
        {(title || closable) && (
          <div className={styles.header}>
            {title && (
              <h2 id="modal-title" className={styles.title}>
                {title}
              </h2>
            )}
            {closable && (
              <button
                type="button"
                className={styles.closeButton}
                onClick={onClose}
                aria-label="Close modal"
              >
                <FiX size={20} />
              </button>
            )}
          </div>
        )}
        <div className={styles.body}>{children}</div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

Modal.displayName = 'Modal';

export interface ModalFooterProps {
  /**
   * The content of the footer
   */
  children: React.ReactNode;
  /**
   * Additional CSS class name
   */
  className?: string;
}

export const ModalFooter: React.FC<ModalFooterProps> = ({ children, className }) => {
  return <div className={classnames(styles.footer, className)}>{children}</div>;
};

ModalFooter.displayName = 'ModalFooter';