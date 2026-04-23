import React from "react";
// Router pour naviguer entre pages
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Dashboard wrapper
import Dashboard from "./components/Dashboard";

// Pages de test
import SystemePage from "./pages/SystemePage";
import AlertePage from "./pages/AlertePage";
import HomePage from "./pages/HomePage";
import ErreurPage from "./pages/ErreurPage";
import LogPage from "./pages/LogPage";
import SettingPage from "./pages/SettingPage";
import RessourcePage from "./pages/RessourcePage";
import MesurePage from "./pages/MesurePage";
import CpuUsageChart from "./components/CPU";
import DiskUsageChart from "./pages/Disk";
import DiskLogs from "./components/Logs";

const HOST = "localhost";

function App() {
  return (
    <Router>
      <Dashboard>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/systemes" element={<SystemePage />} />
          <Route path="/ressource" element={<RessourcePage />} />
          <Route path="/mesure" element={<MesurePage />} />
          <Route path="/alertes" element={<AlertePage />} />
          <Route path="/erreur" element={<ErreurPage />} />
          <Route path="/log" element={<LogPage />} />
          <Route path="/cpu" element={<CpuUsageChart />} />
          {/* <Route path="/disk" element={<DiskLogs />} /> */}
        </Routes>
      </Dashboard>
    </Router>
  );
}

export default App;
