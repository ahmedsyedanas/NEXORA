import { createContext, useCallback, useContext, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  Info,
  X,
  Check,
} from "lucide-react";

const ToastContext = createContext(null);

const toastStyles = {
  success: {
    icon: CheckCircle2,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    title: "Success",
  },
  error: {
    icon: AlertCircle,
    color: "text-rose-600",
    bg: "bg-rose-50",
    title: "Error",
  },
  warning: {
    icon: AlertTriangle,
    color: "text-amber-600",
    bg: "bg-amber-50",
    title: "Warning",
  },
  info: {
    icon: Info,
    color: "text-blue-600",
    bg: "bg-blue-50",
    title: "Information",
  },
};

function ToastItem({ toast, onRemove }) {
  const style = toastStyles[toast.type] || toastStyles.success;
  const Icon = style.icon;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 40, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 40, scale: 0.95 }}
      transition={{ duration: 0.25 }}
      className="relative w-full sm:w-[380px] overflow-hidden bg-white border border-slate-100 rounded-2xl shadow-2xl shadow-slate-900/10"
    >
      <div className="flex items-start gap-3 p-4">
        <div
          className={`w-10 h-10 shrink-0 rounded-xl flex items-center justify-center ${style.bg} ${style.color}`}
        >
          <Icon size={21} />
        </div>

        <div className="flex-1 min-w-0 pt-0.5">
          <p className="text-sm font-bold text-slate-900">
            {toast.title || style.title}
          </p>

          <p className="text-xs text-slate-500 mt-1 leading-relaxed">
            {toast.message}
          </p>
        </div>

        <button
          onClick={() => onRemove(toast.id)}
          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
        >
          <X size={16} />
        </button>
      </div>

      <motion.div
        initial={{ scaleX: 1 }}
        animate={{ scaleX: 0 }}
        transition={{
          duration: toast.duration / 1000,
          ease: "linear",
        }}
        style={{ transformOrigin: "left" }}
        className={`absolute bottom-0 left-0 right-0 h-1 ${
          toast.type === "success"
            ? "bg-emerald-500"
            : toast.type === "error"
              ? "bg-rose-500"
              : toast.type === "warning"
                ? "bg-amber-500"
                : "bg-blue-500"
        }`}
      />
    </motion.div>
  );
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const toast = useCallback((message, type = "success", options = {}) => {
    const id = `${Date.now()}-${Math.random()}`;
    const duration = options.duration || 3500;

    setToasts((current) => [
      ...current,
      {
        id,
        message,
        type,
        title: options.title,
        duration,
      },
    ]);

    return id;
  }, []);

  return (
    <ToastContext.Provider
      value={{
        toast,
        removeToast,
        success: (message, options) => toast(message, "success", options),
        error: (message, options) => toast(message, "error", options),
        warning: (message, options) => toast(message, "warning", options),
        info: (message, options) => toast(message, "info", options),
      }}
    >
      {children}

      <div className="fixed top-5 right-5 z-[100] flex flex-col gap-3 w-[calc(100%-40px)] sm:w-auto pointer-events-none">
        <AnimatePresence mode="popLayout">
          {toasts.map((item) => (
            <div key={item.id} className="pointer-events-auto">
              <ToastItem toast={item} onRemove={removeToast} />
            </div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToast must be used inside ToastProvider");
  }

  return context;
}

export default ToastProvider;
