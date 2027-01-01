
import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  useRef
} from 'react';

const C = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const timers = useRef(new Map());

  const notify = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random();

    setToasts(current => [
      ...current,
      { id, message, type }
    ]);

    const timer = setTimeout(() => {
      setToasts(current =>
        current.filter(toast => toast.id !== id)
      );

      timers.current.delete(id);
    }, 3000);

    timers.current.set(id, timer);
  }, []);

  useEffect(() => {
    return () => {
      timers.current.forEach(timer => clearTimeout(timer));
      timers.current.clear();
    };
  }, []);

  return (
    <C.Provider value={{ notify }}>
      {children}

      <div className="toast-stack">
        {toasts.map(toast => (
          <div
            className={`toast ${toast.type}`}
            key={toast.id}
            role="status"
          >
            {toast.message}
          </div>
        ))}
      </div>
    </C.Provider>
  );
}

export const useToast = () => useContext(C);
