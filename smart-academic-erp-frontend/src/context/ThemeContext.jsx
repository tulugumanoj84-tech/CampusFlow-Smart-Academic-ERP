
import {
  createContext,
  useContext,
  useEffect,
  useState
} from 'react';

const C = createContext(null);

function getInitialTheme() {
  const savedTheme = localStorage.getItem('erp_theme');

  return savedTheme === 'dark' ? 'dark' : 'light';
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('erp_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(current =>
      current === 'light' ? 'dark' : 'light'
    );
  };

  return (
    <C.Provider value={{ theme, toggleTheme }}>
      {children}
    </C.Provider>
  );
}

export const useTheme = () => useContext(C);
