import { useDialog } from '../hooks/useDialog';
import { X } from 'lucide-react';

interface LightboxModalProps {
  open: boolean;
  onClose: () => void;
}

export function LightboxModal({ open, onClose }: LightboxModalProps) {
  const dialog = useDialog(open, onClose);

  if (!open) return null;

  return (
    <div
      className="lightbox-backdrop"
      ref={dialog}
      role="dialog"
      aria-modal="true"
      aria-label="Marza Stream full-screen preview"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button
        type="button"
        className="modal-close lightbox-close"
        onClick={onClose}
        aria-label="Close full-screen preview"
      >
        <X size={18} strokeWidth={2} aria-hidden="true" />
      </button>

      <img
        src="./assets/app-preview.jpg"
        alt="Marza Stream Windows desktop application"
        width={1920}
        height={1032}
        className="lightbox-image"
      />
    </div>
  );
}
