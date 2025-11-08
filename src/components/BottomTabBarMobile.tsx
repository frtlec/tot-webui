// BottomTabBarMobile.tsx
import { Box, IconButton } from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import CategoryIcon from "@mui/icons-material/Category";
import { Brightness6, Search } from "@mui/icons-material";
import { useUI } from "@/store/UIContext"; // Context hook

const BottomTabBarMobile = () => {
    const { activeTab, setActiveTab, darkMode, toggleDarkMode } = useUI();

    return (
        <Box
            sx={{
                display: "flex",
                justifyContent: "space-around",
                alignItems: "center",
                height: 60,
                borderTop: `1px solid ${darkMode ? "#444" : "#ddd"}`,
                backgroundColor: darkMode ? "gray.800" : "white",
                position: "sticky",
                bottom: 0,
                zIndex: 1000,
            }}
        >
            <IconButton
                color={activeTab === 1 ? "primary" : "default"}
                onClick={() => setActiveTab(1)}
            >
                <HomeIcon />
            </IconButton>

            <IconButton
                color={activeTab === 2 ? "primary" : "default"}
                onClick={() => setActiveTab(2)}
            >
                <TrendingUpIcon />
            </IconButton>

            <IconButton
                color={activeTab === 3 ? "primary" : "default"} // örnek: search tab
                onClick={() => setActiveTab(3)}
            >
                <Search />
            </IconButton>

            <IconButton
                color={activeTab === 4 ? "primary" : "default"}
                onClick={() => setActiveTab(4)}
            >
                <CategoryIcon />
            </IconButton>

            <IconButton
                color={activeTab === 5 ? "primary" : "default"}
                onClick={() => setActiveTab(5)}
            >
                <HomeIcon />
            </IconButton>

            <IconButton onClick={toggleDarkMode}>
                <Brightness6 />
            </IconButton>
        </Box>
    );
};

export default BottomTabBarMobile;
