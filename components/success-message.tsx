"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { CheckCircle, X } from "lucide-react";

interface SuccessMessageProps {
  title: string;
  message: string;
  buttonText: string;
  onContinue: () => void;
  onClose?: () => void;
  isOpen?: boolean;
}

export default function SuccessMessage({
  title,
  message,
  buttonText,
  onContinue,
  onClose,
  isOpen = true,
}: SuccessMessageProps) {
  const [mounted, setMounted] = useState(false);

  const handleClose = onClose ?? onContinue;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleClose();
      }
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, handleClose]);

  if (!isOpen || !mounted) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="success-modal-title"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl bg-white text-gray-900 shadow-2xl overflow-hidden border border-gray-200 animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top brand accent bar */}
        <div className="grid grid-cols-4 h-1.5 w-full" aria-hidden="true">
          <span className="bg-[#ff9d00]" />
          <span className="bg-[#48caed]" />
          <span className="bg-[#f73c5c]" />
          <span className="bg-[#2a8bea]" />
        </div>

        {/* Close button */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close popup"
          className="absolute top-4 right-4 rounded-full p-1.5 text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors focus:outline-none focus:ring-2 focus:ring-[#2a8bea]"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="px-6 py-8 text-center">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
          </div>

          <h2
            id="success-modal-title"
            className="text-2xl font-bold text-[#00418d] mb-2"
          >
            {title}
          </h2>
          <p className="text-gray-600 text-sm sm:text-base mb-6 max-w-sm mx-auto">
            {message}
          </p>

          <button
            type="button"
            onClick={onContinue}
            className="px-8 py-2.5 rounded-md bg-gradient-to-r from-[#00418d] to-[#2a8bea] text-white hover:opacity-95 font-medium transition-opacity focus:outline-none focus:ring-2 focus:ring-[#2a8bea] focus:ring-offset-2"
          >
            {buttonText}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
