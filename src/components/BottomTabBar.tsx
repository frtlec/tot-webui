// BottomTabBar.tsx
import { Avatar, Box, IconButton } from "@mui/material";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import CategoryIcon from "@mui/icons-material/Category";
import { Brightness6 } from "@mui/icons-material";
import { useUI } from "@/store/UIContext"; // Context hook

const BottomTabBar = () => {
    const { activeTab, setActiveTab, darkMode, toggleDarkMode } = useUI();

    return (
        <Box
            sx={{
                display: 'flex',
                justifyContent: 'space-around',
                mt: 2,
                pt: 2,
                borderTop: `1px solid ${darkMode ? '#444' : '#ddd'}`,
            }}
        >
            <IconButton
                color={activeTab === 1 ? "primary" : "default"}
                onClick={() => setActiveTab(1)}
            >
                <TrendingUpIcon />
            </IconButton>
            <IconButton
                color={activeTab === 2 ? "primary" : "default"}
                onClick={() => setActiveTab(2)}
            >
                <CategoryIcon />

            </IconButton>
            <IconButton
                color={activeTab === 3 ? "primary" : "default"}
                onClick={() => setActiveTab(3)}
            >
                <Avatar
                    src={"https://i.pravatar.cc/150?img=3"}
                    sx={{ width: 24, height: 24 }}
                />
            </IconButton>
            <IconButton onClick={toggleDarkMode}>
                <Brightness6 />
            </IconButton>
        </Box>
    );
};

export default BottomTabBar;
