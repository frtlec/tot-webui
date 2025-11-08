import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";
import { UIProvider, useUI } from "@/store/UIContext"; // context

// Temalar
const lightTheme = createTheme({
  palette: { mode: "light", primary: { main: "#f59e0b" }, background: { default: "#ffffff" } },
});

const darkTheme = createTheme({
  palette: { mode: "dark", primary: { main: "#f59e0b" }, background: { default: "#111827" } },
});

// ThemeProvider wrapper, artık useUI güvenle kullanılabilir
const ThemeWrapper = ({ children }: { children: React.ReactNode }) => {
  const { darkMode } = useUI();
  return (
    <ThemeProvider theme={darkMode ? darkTheme : lightTheme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
};

// Root component
function Root() {
  return (
    <UIProvider>
      <ThemeWrapper>
        <App />
      </ThemeWrapper>
    </UIProvider>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Root />
  </StrictMode>
);
