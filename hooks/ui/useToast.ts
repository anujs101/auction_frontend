'use client';

import { toast } from 'sonner';

export const useToast = () => {
  const showToast = {
    success: (message: string, description?: string) => {
      toast.success(message, { description });
    },
    
    error: (message: string, description?: string) => {
      toast.error(message, { description });
    },
    
    warning: (message: string, description?: string) => {
      toast.warning(message, { description });
    },
    
    info: (message: string, description?: string) => {
      toast.info(message, { description });
    },
    
    loading: (message: string, description?: string) => {
      return toast.loading(message, { description });
    },
    
    promise: <T>(
      promise: Promise<T>,
      messages: {
        loading: string;
        success: string | ((data: T) => string);
        error: string | ((error: any) => string);
      }
    ) => {
      return toast.promise(promise, messages);
    }
  };
  
  return { toast: showToast };
};

// Export individual toast functions for convenience
export const { success: toastSuccess, error: toastError, warning: toastWarning, info: toastInfo } = {
  success: (message: string, description?: string) => toast.success(message, { description }),
  error: (message: string, description?: string) => toast.error(message, { description }),
  warning: (message: string, description?: string) => toast.warning(message, { description }),
  info: (message: string, description?: string) => toast.info(message, { description })
};