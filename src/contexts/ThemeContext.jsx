import { useState } from "react";
import { ThemeContext } from "./ThemeContextData";

const ThemeContextProvider = ({ children }) => {
  const [isLightTheme, setIsLightTheme] = useState(true);
  const [light] = useState({ syntax: "#555", ui: "#ddd", bg: "#eee" });
  const [dark] = useState({ syntax: "#ddd", ui: "#333", bg: "#555" });

  return (
    <ThemeContext.Provider
      value={{ isLightTheme, light, dark, setIsLightTheme }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeContextProvider;
