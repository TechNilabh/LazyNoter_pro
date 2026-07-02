"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";

type ToastType = "success" | "error" | "info";

interface Toast {
  id: string;
  message: string;
  type: ToastType;
}

interface ToastContextType {
  showToast: (message: string, type?: ToastType) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a NotificationProvider");
  }
  return context;
};

// Also export useNotification to align with system expectations
export const useNotification = useToast;

export const NotificationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = (message: string, type: ToastType = "success") => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);

    // Auto-remove after 4 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      
      {/* Toast Portal Container */}
      <div className="fixed bottom-6 right-6 z-[9999] flex flex-col gap-3 max-w-sm w-full pointer-events-none">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.2 } }}
              className="pointer-events-auto bg-[#F9F9F7] border-[2.5px] border-[#111111] shadow-[4px_4px_0px_#111111] p-4 flex items-center gap-3.5 select-none rounded-none"
            >
              {/* Mascot Mini Badge (Nappy smiling/waving guide) */}
              <div className="relative w-12 h-12 bg-[#8B5CF6] border-[2px] border-[#111111] shadow-[2px_2px_0px_#111111] flex items-center justify-center flex-shrink-0">
                {/* Left Ear */}
                <div className="absolute -top-1.5 -left-1 w-4 h-3 bg-[#8B5CF6] border-[1.5px] border-[#111111] rounded-t-full -rotate-12"></div>
                {/* Right Ear */}
                <div className="absolute -top-1.5 -right-1 w-4 h-3 bg-[#8B5CF6] border-[1.5px] border-[#111111] rounded-t-full rotate-12"></div>
                
                {/* Face Mask */}
                <div className="absolute top-2 w-full h-4 bg-[#111111] flex items-center justify-center gap-1.5">
                  <div className="w-1.5 h-1.5 bg-white rounded-full flex items-center justify-center overflow-hidden">
                    <div className="w-0.5 h-0.5 bg-[#111111] rounded-full"></div>
                  </div>
                  <div className="w-1.5 h-1.5 bg-white rounded-full flex items-center justify-center overflow-hidden">
                    <div className="w-0.5 h-0.5 bg-[#111111] rounded-full"></div>
                  </div>
                </div>

                {/* Happy Mouth / Waving Arm */}
                <div className="absolute bottom-1 w-3 h-1.5 border-b-[2px] border-[#111111] rounded-b-full"></div>
              </div>

              {/* Message */}
              <div className="flex-1">
                <h4 className="font-headline text-xs font-black uppercase text-[#111111] tracking-tight">
                  {toast.type === "success" ? "System Success" : toast.type === "error" ? "System Error" : "System Notification"}
                </h4>
                <p className="font-body text-[11px] font-semibold text-[#494454] leading-snug mt-0.5">
                  {toast.message}
                </p>
              </div>

              {/* Close Button */}
              <button
                onClick={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))}
                className="text-[#111111] font-black text-xs hover:scale-110 transition-transform px-1 cursor-pointer"
              >
                ✕
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};
