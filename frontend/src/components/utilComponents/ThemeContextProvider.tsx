import { Theme, createTheme } from "@mui/material";
import { FC, PropsWithChildren, createContext } from "react";
import { useColorTheme } from "../../hooks/useColorTheme";

interface ThemeContextType {
    mode: string;
    toggleColorMode: () => void;
    theme: Theme;
}

/**
 * Context for managing the application theme.
 */
export const ThemeContext = createContext<ThemeContextType>({
    mode: "light",
    toggleColorMode: () => {},
    theme: createTheme(),
});

/**
 * Provider component for the `ThemeContext` context.
 *
 * @param children - The React node children of the component.
 * @returns The rendered provider component.
 */
export const ThemeContextProvider: FC<PropsWithChildren> = ({ children }) => {
    const value = useColorTheme();
    return (
        <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
    );
};
