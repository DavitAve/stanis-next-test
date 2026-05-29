"use html";
"use client";

import React, { useEffect } from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
}) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-graphite/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="relative bg-clay border-3 border-graphite w-full max-w-md p-6 rounded-sm shadow-[4px_4px_0px_#2C3539] animate-in fade-in zoom-in-95 duration-200 select-none">
        <div className="flex justify-between items-center border-b-3 border-graphite pb-2 mb-4">
          <h3 className="text-sm font-black uppercase tracking-wider text-graphite">
            {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="text-lg font-black text-graphite hover:text-terracotta transition-colors focus:outline-none"
          >
            ✕
          </button>
        </div>

        <div className="text-xs uppercase font-bold text-graphite/90 leading-relaxed mb-6">
          {children}
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="bg-denim hover:bg-denim/90 text-white font-bold uppercase px-6 py-2 border-3 border-graphite tracking-wider transition-colors shadow-[2px_2px_0px_#2C3539] active:translate-y-0.5 active:shadow-none text-xs"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
