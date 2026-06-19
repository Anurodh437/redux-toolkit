import { useContext } from "react";
import { ThemeContext } from "../contexts/ThemeContextData";

const Navbar = () => {
  const contextData = useContext(ThemeContext);
  const { isLightTheme, dark, light } = contextData;
  const theme = isLightTheme ? light : dark;

  return (
    <nav style={{background: theme.ui, color: theme.syntax}}>
      <h1>Context App</h1>
      <ul>
        <li>Home</li>
        <li>About</li>
        <li>Contact</li>
      </ul>
    </nav>
  );
};

export default Navbar;
