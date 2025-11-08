import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useTheme, useMediaQuery } from "@mui/material";
import MainLayout from "@/layouts/MainLayout";
import MobileLayout from "@/layouts/MobileLayout";
import Flows from "@/pages/flows/flows";
import Game from "@/pages/game/game";

const App: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md")); // 960px altı mobil sayılır
  const Layout = isMobile ? MobileLayout : MainLayout;

  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Flows />} />
          <Route path="/game/:questionId" element={<Game />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
