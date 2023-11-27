import "./App.css";
import { HashRouter as Router, Route, Routes } from "react-router-dom";
import { LandingPage } from "./pages/LandingPage";
import { RecoilRoot } from "recoil";
import { Fungi } from "./pages/Fungi";
import { Error } from "./pages/Error.tsx";
import { SearchResults } from "./pages/SearchResults.tsx";
import { useThemeContext } from "./hooks/useThemeContext.ts";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { useEffect } from "react";

function App() {
    const { theme, mode, toggleColorMode } = useThemeContext();

    // Sets light or dark mode dependent on what is saved in local storage when app is mounted
    useEffect(() => {
        const modeFromStorage = localStorage.getItem("mode");
        if (modeFromStorage && mode !== modeFromStorage) {
            toggleColorMode();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Updates local storage with the preferred mode, everytime it changes
    useEffect(() => {
        localStorage.setItem("mode", mode);
    }, [mode]);

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <RecoilRoot>
                <Router>
                    <Routes>
                        <Route path="/" element={<LandingPage />} />
                        <Route
                            path="/searchresults"
                            element={<SearchResults />}
                        />
                        <Route path="/fungi/:id" element={<Fungi />} />
                        <Route path="/error" element={<Error />} />
                        <Route path="*" element={<Error />} />
                    </Routes>
                </Router>
            </RecoilRoot>
        </ThemeProvider>
    );
}

export default App;
