import React from "react";
import SystemDashboard from "../components/SystemeDashboad";
import SystemInfo from "../components/SysInfo";
import LogsInfo from "../components/LogsInfo";
import SInfo32 from "../components/SInfo32";

const HomePage = () => (
  <div className="text-center text-gray-700">
    <h2 className="text-2xl font-bold my-4">Bienvenue sur le Dashboard</h2>
    <p>Ici, vous pouvez suivre l'état de vos systèmes.</p>
    <SystemInfo/>
  </div>
);

export default HomePage;
