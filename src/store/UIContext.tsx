// UIContext.tsx
import { useMediaQuery, useTheme } from "@mui/material";
import { createContext, useContext, useState, type ReactNode } from "react";

interface UIContextType {
    activeTab: number;
    setActiveTab: (tab: number) => void;
    darkMode: boolean;
    toggleDarkMode: () => void;
    resetTab: () => void;
}

const UIContext = createContext<UIContextType | undefined>(undefined);

export const UIProvider = ({ children }: { children: ReactNode }) => {
    const [activeTab, setActiveTab] = useState(1);
    const [darkMode, setDarkMode] = useState(true);
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("md"));

    const toggleDarkMode = () => setDarkMode((prev) => !prev);
    const resetTab = () => isMobile ? setActiveTab(0) : 1;

    return (
        <UIContext.Provider
            value={{ activeTab, setActiveTab, darkMode, toggleDarkMode, resetTab }}
        >
            {children}
        </UIContext.Provider>
    );
};

// Custom hook
export const useUI = () => {
    const context = useContext(UIContext);
    if (!context) {
        throw new Error("useUI must be used within a UIProvider");
    }
    return context;
};
