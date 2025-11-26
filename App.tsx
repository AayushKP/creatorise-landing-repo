import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Preloader from "./components/Preloader";
import AnimatedSection from "./components/AnimatedSection";

// Pages
import HomePage from "./pages/HomePage";
import ShowcasePage from "./pages/ShowcasePage";
import ToolsPage from "./pages/ToolsPage";
import CommunityPage from "./pages/CommunityPage";

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  const [loading, setLoading] = useState(true);

  // Preloader only once on initial load
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Preloader />;

  return (
    <Router>
      <div className="bg-[#F7F052] text-[#1E1E1E] font-sans overflow-x-hidden antialiased">
        <Header />
        <ScrollToTop />

        <main>
          <AnimatedSection>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/showcase" element={<ShowcasePage />} />
              <Route path="/tools" element={<ToolsPage />} />
              <Route path="/community" element={<CommunityPage />} />
            </Routes>
          </AnimatedSection>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
