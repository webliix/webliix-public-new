import React from 'react';
import { X, CheckCircle, Info, AlertCircle } from 'lucide-react';
import { useModal } from '../../context/ModalContext';
import WebliixIcon from '../ui/WebliixIcon';

export default function SpatialModal() {
  const { modalConfig, closeModal, toast } = useModal();

  return (
    <>
      {/* Toast Notification */}
      {toast.visible && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-6 right-4 sm:right-6 z-50 flex items-center gap-3 px-5 py-3.5 max-w-[calc(100vw-2rem)] sm:max-w-md theme-rounded-card glass-spatial border border-theme-primary shadow-spatial text-sm font-medium text-theme-text animate-fade-fast"
        >
          {toast.type === 'success' ? (
            <WebliixIcon icon={CheckCircle} variant="inline" size="lg" color="success" />
          ) : toast.type === 'error' ? (
            <WebliixIcon icon={AlertCircle} variant="inline" size="lg" color="error" />
          ) : (
            <WebliixIcon icon={Info} variant="inline" size="lg" color="primary" />
          )}
          <span>{toast.message}</span>
        </div>
      )}

      {/* Global Spatial Modal Dialog */}
      {modalConfig.isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          {/* Backdrop */}
          <div
            onClick={closeModal}
            className="fixed inset-0 bg-black/65 backdrop-blur-sm animate-fade-fast"
          />

          {/* Modal Body */}
          <div className="relative w-full max-w-2xl glass-spatial theme-rounded-card p-6 sm:p-8 z-10 border border-theme-border shadow-spatial-lg max-h-[90vh] overflow-y-auto animate-fade-fast">
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-theme-border">
              <h3 className="text-xl sm:text-2xl font-display font-bold text-theme-text">
                {modalConfig.title}
              </h3>
              <button
                onClick={closeModal}
                className="p-2 theme-rounded-btn text-theme-muted hover:text-theme-text hover:bg-theme-border/30 transition cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="text-theme-text text-sm sm:text-base leading-relaxed">
              {modalConfig.content}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
