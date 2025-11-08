// MobileLayout.tsx
import { Box } from "@mui/material";
import Flows from "@/pages/flows/flows";
import TrendingList from "@/components/trendQuestions";
import CategoryComponent from "@/components/categoryList";
import ProfileComponent from "@/components/profile";
import { useUI } from "@/store/UIContext"; // Context hook
import type { ReactNode } from "react";
import BottomTabBarMobile from "@/components/BottomTabBarMobile";
import Search from "@/components/search";

interface MobileLayoutProps {
    children: ReactNode;
}

const MobileLayout: React.FC<MobileLayoutProps> = ({ children }) => {
    const { activeTab, darkMode } = useUI(); // Context üzerinden alıyoruz

    const renderCurrentContent = () => {
        switch (activeTab) {
            case 0:
                return <div>{children}</div>;
            case 1:
                return <Flows />;
            case 2:
                return <TrendingList />;
            case 3:
                return <Search />;
            case 4:
                return <CategoryComponent />;
            case 5:
                return <ProfileComponent />;
        }
    };

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
            {/* Search + Active Content */}
            <Box
                sx={{
                    flexGrow: 1,
                    p: 2,
                    overflowY: 'auto',
                    backgroundColor: darkMode ? 'gray.900' : 'white'
                }}
            >
                {renderCurrentContent()}
            </Box>

            <BottomTabBarMobile /> {/* Context üzerinden aktif tab ve darkMode kullanılıyor */}
        </Box>
    );
};

export default MobileLayout;
