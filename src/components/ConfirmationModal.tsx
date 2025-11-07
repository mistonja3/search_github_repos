import type { ConfirmationModalProps } from '../types/componentTypes';

// Confirmation modal component for removing all the liked repositories from localStorage
export const ConfirmationModal = ({
  isOpen,
  title,
  message,
  onConfirm,
  onCancel,
}: ConfirmationModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="confirmation-overlay" onClick={onCancel}>
      <div
        className="confirmation-content"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="confirmation-title">{title}</h3>
        <p className="confirmation-message">{message}</p>
        <div className="confirmation-actions">
          <button className="confirmation-cancel" onClick={onCancel}>
            Cancel
          </button>
          <button className="confirmation-confirm" onClick={onConfirm}>
            Remove All
          </button>
        </div>
      </div>
    </div>
  );
};
