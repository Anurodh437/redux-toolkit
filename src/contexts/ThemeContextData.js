import { createContext } from "react";

// Export the context from a separate module so Fast Refresh
// can safely apply the `react-refresh/only-export-components` rule.
export const ThemeContext = createContext();

