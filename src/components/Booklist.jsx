import { useContext } from "react";
import { ThemeContext } from "../contexts/ThemeContextData";

const Booklist = () => {
  const contextData = useContext(ThemeContext);
  const { isLightTheme, dark, light } = contextData;
  const theme = isLightTheme ? light : dark;

  return (
    <div
      className="book-list"
      style={{ background: theme.ui, color: theme.syntax }}
    >
      <ul>
        <li>the way of kings</li>
        <li>the name of the wind</li>
        <li>the final empire</li>
      </ul>
    </div>
  );
};

export default Booklist;
