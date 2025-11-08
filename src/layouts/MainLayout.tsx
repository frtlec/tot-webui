// MainLayout.tsx
import { Autocomplete, Box, IconButton, TextField } from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import CategoryIcon from "@mui/icons-material/Category";
import { Brightness6 } from "@mui/icons-material";
import type { ReactNode } from "react";
import { getTrendingQuestions } from '../fakedata';
import TrendingList from "@/components/trendQuestions";
import CategoryComponent from "@/components/categoryList";
import ProfileComponent from "@/components/profile";
import { useNavigate } from "react-router-dom";
import Search from "@/components/search";
import { useUI } from "@/store/UIContext"; // Context hook
import BottomTabBar from "@/components/BottomTabBar";

interface LayoutProps {
  children: ReactNode; // sadece anasayfa içeriği
}

const drawerWidth = 500;
const trendingQuestions = getTrendingQuestions();

const MainLayout: React.FC<LayoutProps> = ({ children }) => {
  const navigate = useNavigate();
  const { activeTab, setActiveTab, darkMode, toggleDarkMode } = useUI(); // context

  const renderCurrentContent = () => {
    switch (activeTab) {
      case 1:
        return <TrendingList />;
      case 2:
        return <CategoryComponent />;
      case 3:
        return <ProfileComponent />;
      default:
        return null; // 0 veya default tab için boş bırakıyoruz, children render edilecek
    }
  };

  return (
    <Box sx={{ display: 'flex', height: '100vh' }}>
      {/* Sidebar */}
      <Box
        sx={{
          width: drawerWidth,
          p: 2,
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: darkMode ? 'gray.900' : 'white'
        }}
      >
        {/* Arama */}
        <Search />
        <Box sx={{ flexGrow: 1, mt: 2 }}>
          {renderCurrentContent()}
        </Box>
        <BottomTabBar />
      </Box>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          transition: 'margin 0.3s',
          position: 'relative',
          height: '100vh',        // full ekran yüksekliği
          overflowY: 'auto',      // taşan içerik scroll
        }}
      >
        <Box sx={{ p: 2 }}>{children}</Box>
      </Box>
    </Box>
  );
};

export default MainLayout;
