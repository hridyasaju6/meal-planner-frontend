import { createContext, useState } from "react";

export const AppContext = createContext();

export function AppProvider({ children }) {
  const [selectedRecipes, setSelectedRecipes] = useState([]);

  return (
    <AppContext.Provider value={{ selectedRecipes, setSelectedRecipes }}>
      {children}
    </AppContext.Provider>
  );
}