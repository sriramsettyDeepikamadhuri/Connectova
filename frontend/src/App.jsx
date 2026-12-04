import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import WelcomeIntro from "./components/WelcomeIntro";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ProviderDashboard from "./pages/ProviderDashboard";
import SeekerDashboard from "./pages/SeekerDashboard";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";

function AppShell() {
  const [showIntro, setShowIntro] = useState(() => !sessionStorage.getItem("connectovaIntroSeen"));
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  const finishIntro = () => {
    sessionStorage.setItem("connectovaIntroSeen", "yes");
    setShowIntro(false);
  };

  return (
    <>
      {showIntro && <WelcomeIntro onFinish={finishIntro} />}
      <Navbar />
      <main className="page-shell">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/provider" element={<ProviderDashboard />} />
          <Route path="/seeker" element={<SeekerDashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}

export default function App() {
  return <BrowserRouter><AppShell /></BrowserRouter>;
}
