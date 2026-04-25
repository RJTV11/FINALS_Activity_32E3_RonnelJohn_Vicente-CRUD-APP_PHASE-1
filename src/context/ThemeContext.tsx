import React, { createContext, useState, type ReactNode } from "react";

type Theme = "light" | "dark" | "ocean" | "forest";
type ThemeContextType = { theme: Theme; setTheme: (theme: Theme) => void; };

export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<Theme>("light");

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <div className={`theme-${theme} min-h-screen`}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
};