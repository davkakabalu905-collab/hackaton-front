import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

type ToastTone = 'success' | 'error' | 'info';

interface ToastEntry {
  id: number;
  message: string;
  tone: ToastTone;
}

interface ToastApi {
  push: (message: string, tone?: ToastTone) => void;
}

const ToastContext = createContext<ToastApi | null>(null);

const TONE_CLASSES: Record<ToastTone, string> = {
  success: 'border-vert2/30 bg-vert text-ivoire',
  error: 'border-red-800/30 bg-[#7A2E27] text-white',
  info: 'border-sable bg-white text-vert',
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useState<ToastEntry[]>([]);

  const push = useCallback((message: string, tone: ToastTone = 'info') => {
    const id = Date.now() + Math.random();
    setEntries((current) => [...current, { id, message, tone }]);
    window.setTimeout(() => {
      setEntries((current) => current.filter((entry) => entry.id !== id));
    }, 5000);
  }, []);

  const value = useMemo<ToastApi>(() => ({ push }), [push]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-[60] flex flex-col items-center gap-2 px-4 sm:bottom-6">
        <div role="status" aria-live="polite" className="flex w-full max-w-sm flex-col gap-2">
          {entries.map((entry) => (
            <div
              key={entry.id}
              className={`pointer-events-auto rounded-xl border px-4 py-2.5 text-sm shadow-lift ${TONE_CLASSES[entry.tone]}`}
            >
              {entry.message}
            </div>
          ))}
        </div>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastApi {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToast doit être utilisé dans ToastProvider');
  return context;
}
