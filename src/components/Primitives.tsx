import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertCircle, CheckCircle, Info, X, XCircle, Loader2 } from 'lucide-react';

// Container Primitive
interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  id?: string;
}

export function Container({ children, className = '', size = 'lg', id }: ContainerProps) {
  const maxW = {
    sm: 'max-w-3xl',
    md: 'max-w-5xl',
    lg: 'max-w-7xl',
    xl: 'max-w-[1440px]',
    full: 'max-w-full',
  };

  return (
    <div id={id} className={`w-full mx-auto px-4 sm:px-6 lg:px-8 ${maxW[size]} ${className}`}>
      {children}
    </div>
  );
}

// Section Primitive
interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  py?: 'none' | 'sm' | 'md' | 'lg';
}

export function Section({ children, className = '', id, py = 'md' }: SectionProps) {
  const paddingY = {
    none: 'py-0',
    sm: 'py-6 sm:py-8',
    md: 'py-12 sm:py-16',
    lg: 'py-20 sm:py-28',
  };

  return (
    <section id={id} className={`${paddingY[py]} ${className}`}>
      {children}
    </section>
  );
}

// Button Primitive
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  id?: string;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  className = '',
  disabled,
  id,
  ...props
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center font-sans font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-green/50 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none cursor-pointer';

  const variants = {
    primary: 'bg-brand-green text-white hover:bg-brand-green-hover shadow-sm',
    secondary: 'bg-brand-green-light text-brand-green-dark hover:bg-brand-green/10 dark:bg-brand-green-dark/20 dark:text-brand-green-light',
    outline: 'border border-gray-300 dark:border-neutral-800 text-gray-700 dark:text-neutral-200 hover:bg-gray-50 dark:hover:bg-neutral-900',
    ghost: 'text-gray-700 dark:text-neutral-200 hover:bg-gray-100 dark:hover:bg-neutral-900',
    danger: 'bg-red-600 text-white hover:bg-red-700 shadow-sm',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  return (
    <button
      id={id}
      disabled={disabled || isLoading}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
      {!isLoading && leftIcon && <span className="mr-2 inline-flex">{leftIcon}</span>}
      <span>{children}</span>
      {!isLoading && rightIcon && <span className="ml-2 inline-flex">{rightIcon}</span>}
    </button>
  );
}

// Input Primitive
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  id: string;
}

export function Input({
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  className = '',
  id,
  ...props
}: InputProps) {
  return (
    <div className="w-full flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-xs font-medium text-gray-700 dark:text-neutral-300">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {leftIcon && (
          <span className="absolute left-3 text-gray-400 dark:text-neutral-500 pointer-events-none">
            {leftIcon}
          </span>
        )}
        <input
          id={id}
          className={`w-full rounded-lg border bg-white dark:bg-neutral-900 px-3.5 py-2 text-sm text-gray-900 dark:text-neutral-100 placeholder-gray-400 focus:border-brand-green focus:outline-none focus:ring-2 focus:ring-brand-green/20 disabled:cursor-not-allowed disabled:opacity-50 transition-colors duration-150
            ${leftIcon ? 'pl-10' : ''} 
            ${rightIcon ? 'pr-10' : ''}
            ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : 'border-gray-200 dark:border-neutral-800'}
            ${className}`}
          {...props}
        />
        {rightIcon && (
          <span className="absolute right-3 text-gray-400 dark:text-neutral-500">
            {rightIcon}
          </span>
        )}
      </div>
      {error && <span className="text-xs text-red-500 font-medium">{error}</span>}
      {!error && helperText && <span className="text-xs text-gray-500">{helperText}</span>}
    </div>
  );
}

// Card Primitive
interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  id?: string;
  hoverable?: boolean;
}

export function Card({ children, className = '', onClick, id, hoverable = false }: CardProps) {
  const interactivity = onClick ? 'cursor-pointer' : '';
  const hoverEffect = hoverable || onClick
    ? 'hover:shadow-md hover:border-gray-300 dark:hover:border-neutral-700 hover:scale-[1.01] transition-all duration-200'
    : '';

  return (
    <div
      id={id}
      onClick={onClick}
      className={`rounded-xl border border-gray-100 dark:border-neutral-900 bg-white dark:bg-neutral-900/40 p-5 shadow-sm ${interactivity} ${hoverEffect} ${className}`}
    >
      {children}
    </div>
  );
}

// Badge Primitive
interface BadgeProps {
  children: React.ReactNode;
  variant?: 'success' | 'warning' | 'error' | 'info' | 'neutral';
  id?: string;
  className?: string;
}

export function Badge({ children, variant = 'neutral', id, className = '' }: BadgeProps) {
  const styles = {
    success: 'bg-emerald-50 text-emerald-700 border-emerald-100 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-900/30',
    warning: 'bg-amber-50 text-amber-700 border-amber-100 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-900/30',
    error: 'bg-red-50 text-red-700 border-red-100 dark:bg-red-950/20 dark:text-red-400 dark:border-red-900/30',
    info: 'bg-blue-50 text-blue-700 border-blue-100 dark:bg-blue-950/20 dark:text-blue-400 dark:border-blue-900/30',
    neutral: 'bg-gray-100 text-gray-700 border-gray-200 dark:bg-neutral-800 dark:text-neutral-300 dark:border-neutral-700/50',
  };

  return (
    <span
      id={id}
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${styles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}

// Spinner Primitive
export function Spinner({ className = '', size = 'md' }: { className?: string; size?: 'sm' | 'md' | 'lg' }) {
  const sizeClass = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  }[size];

  return <Loader2 className={`animate-spin text-brand-green ${sizeClass} ${className}`} />;
}

// Skeleton Primitive
export function Skeleton({ className = '' }: { className?: string }) {
  return (
    <div className={`animate-pulse bg-gray-200 dark:bg-neutral-800 rounded ${className}`} />
  );
}

// Empty State Primitive
interface EmptyStateProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  id?: string;
}

export function EmptyState({ title, description, icon, action, id }: EmptyStateProps) {
  return (
    <div id={id} className="flex flex-col items-center justify-center py-12 px-4 text-center">
      {icon && <div className="text-gray-400 dark:text-neutral-600 mb-4">{icon}</div>}
      <h3 className="text-base font-semibold text-gray-900 dark:text-neutral-100 mb-1">{title}</h3>
      <p className="text-sm text-gray-500 max-w-sm mb-6">{description}</p>
      {action && action}
    </div>
  );
}

// Error State Primitive
interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
  id?: string;
}

export function ErrorState({ title = 'An error occurred', message, onRetry, id }: ErrorStateProps) {
  return (
    <div id={id} className="rounded-xl border border-red-100 dark:border-red-950/30 bg-red-50/50 dark:bg-red-950/10 p-6 max-w-md mx-auto text-center">
      <AlertCircle className="w-10 h-10 text-red-500 mx-auto mb-3" />
      <h3 className="text-base font-semibold text-red-950 dark:text-red-400 mb-1">{title}</h3>
      <p className="text-sm text-red-700 dark:text-red-500 mb-4">{message}</p>
      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry} className="border-red-200 hover:bg-red-50 dark:border-red-950">
          Try Again
        </Button>
      )}
    </div>
  );
}

// Modal Primitive
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  id?: string;
}

export function Modal({ isOpen, onClose, title, children, id }: ModalProps) {
  // Prevent body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div id={id} className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="relative w-full max-w-md bg-white dark:bg-neutral-900 rounded-2xl p-6 shadow-xl border border-gray-100 dark:border-neutral-800 z-10"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900 dark:text-neutral-100">{title}</h2>
              <button
                onClick={onClose}
                className="p-1 rounded-full text-gray-400 hover:text-gray-500 hover:bg-gray-100 dark:hover:bg-neutral-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="text-sm text-gray-700 dark:text-neutral-300">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

// Drawer Primitive
interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  position?: 'left' | 'right';
  id?: string;
}

export function Drawer({ isOpen, onClose, title, children, position = 'right', id }: DrawerProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const xVal = position === 'right' ? '100%' : '-100%';

  return (
    <AnimatePresence>
      {isOpen && (
        <div id={id} className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          />

          {/* Drawer Body */}
          <motion.div
            initial={{ x: xVal }}
            animate={{ x: 0 }}
            exit={{ x: xVal }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className={`absolute top-0 bottom-0 z-10 w-full max-w-sm bg-white dark:bg-neutral-900 p-6 shadow-2xl flex flex-col border-neutral-100 dark:border-neutral-800
              ${position === 'right' ? 'right-0 border-l' : 'left-0 border-r'}`}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-gray-900 dark:text-neutral-100">{title}</h2>
              <button
                onClick={onClose}
                className="p-1 rounded-full text-gray-400 hover:text-gray-500 hover:bg-gray-100 dark:hover:bg-neutral-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto pr-1">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

// Toast Primitive (Notification container)
export interface ToastItem {
  id: string;
  message: string;
  type?: 'success' | 'error' | 'info';
}

export function Toast({ item, onClose }: { item: ToastItem; onClose: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const icons = {
    success: <CheckCircle className="w-5 h-5 text-emerald-500" />,
    error: <XCircle className="w-5 h-5 text-red-500" />,
    info: <Info className="w-5 h-5 text-blue-500" />,
  };

  const borderColors = {
    success: 'border-emerald-100 dark:border-emerald-950/50',
    error: 'border-red-100 dark:border-red-950/50',
    info: 'border-blue-100 dark:border-blue-950/50',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className={`flex items-center gap-3 bg-white dark:bg-neutral-900 border rounded-xl p-3.5 shadow-lg max-w-sm ${borderColors[item.type || 'info']}`}
    >
      {icons[item.type || 'info']}
      <p className="text-xs font-medium text-gray-800 dark:text-neutral-200 flex-1">{item.message}</p>
      <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-neutral-300">
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  );
}

// Global Toast Container helper
export function useToast() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const addToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const ToastContainer = () => (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <div key={toast.id} className="pointer-events-auto">
            <Toast item={toast} onClose={() => removeToast(toast.id)} />
          </div>
        ))}
      </AnimatePresence>
    </div>
  );

  return { addToast, ToastContainer };
}

// Avatar Primitive
export function Avatar({ src, name, className = '', size = 'md' }: { src?: string | null; name: string; className?: string; size?: 'sm' | 'md' | 'lg' }) {
  const sizeClass = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-16 h-16 text-xl',
  }[size];

  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .substring(0, 2)
    .toUpperCase();

  return (
    <div className={`relative flex items-center justify-center rounded-full overflow-hidden font-display font-semibold bg-brand-green text-white ${sizeClass} ${className}`}>
      {src ? (
        <img src={src} alt={name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
      ) : (
        <span>{initials}</span>
      )}
    </div>
  );
}

// Icon Wrapper Primitive
export function IconWrapper({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`flex items-center justify-center w-8 h-8 rounded-lg bg-gray-100 dark:bg-neutral-800 text-gray-600 dark:text-neutral-400 ${className}`}>
      {children}
    </div>
  );
}
