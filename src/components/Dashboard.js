import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  HiHome,
  HiServer,
  HiExclamationCircle,
  HiMenu,
  HiX,
} from "react-icons/hi";
import { BiError } from "react-icons/bi";
import { FaDatabase, FaFileAlt, FaHdd, FaMicrochip, FaTachometerAlt } from "react-icons/fa";

const navItems = [
  { name: "Accueil", path: "/", icon: <HiHome size={20} /> },
  { name: "CPU usage", path: "/cpu", icon: <FaMicrochip size={20} /> },
  // { name: "Disk usage", path: "/disk", icon: <FaHdd size={20} /> },
  { name: "Systèmes", path: "/systemes", icon: <HiServer size={20} /> },
  { name: "Ressource", path: "/ressource", icon: <FaDatabase size={20} /> },
  { name: "Mesure", path: "/mesure", icon: <FaTachometerAlt size={20} /> },
  { name: "Alertes", path: "/alertes", icon: <HiExclamationCircle size={20} /> },
  { name: "Erreurs", path: "/erreur", icon: <BiError size={20} /> },
  { name: "Logs", path: "/log", icon: <FaFileAlt size={20} /> },
];

const Dashboard = ({ children }) => {
  const [open, setOpen] = useState(true); // pour sidebar
  const [mobileOpen, setMobileOpen] = useState(false); // pour menu mobile
  const location = useLocation();

  return (
    <div className="bg-gray-100 flex flex-col md:flex-row">
      {/* ===== Sidebar (visible à partir de md) ===== */}
      <div
        className={`hidden h-screen md:block bg-gray-800 text-white transition-all duration-300 ${
          open ? "w-64" : "w-16"
        }`}
      >
        <div className="flex items-center justify-between p-4">
          <span className={`text-lg font-bold ${open ? "block" : "hidden"}`}>
            Dashboard
          </span>
          <HiMenu
            className="cursor-pointer"
            size={24}
            onClick={() => setOpen(!open)}
          />
        </div>

        <nav className="mt-6 flex flex-col gap-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link key={item.name} to={item.path} className="group relative">
                <motion.div
                  whileHover={{ scale: 1.02, x: 5 }}
                  className={`flex items-center gap-3 p-3 mx-2 rounded-md cursor-pointer transition-colors
                    ${isActive ? "bg-gray-700" : "hover:bg-gray-700"}
                  `}
                >
                  {item.icon}
                  <span className={`${open ? "block" : "hidden"}`}>
                    {item.name}
                  </span>
                </motion.div>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* ===== Navbar (visible seulement en dessous de md) ===== */}
      <div className="md:hidden fixed w-full bg-gray-800 text-white">
        <div className="flex items-center justify-between p-4">
          <span className="text-lg font-bold">Dashboard</span>
          <button onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <HiX size={28} /> : <HiMenu size={28} />}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              initial={{ height: 0 }}
              animate={{ height: "auto" }}
              exit={{ height: 0 }}
              className="flex flex-col gap-2 overflow-hidden bg-gray-700 py-3"
            >
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`flex items-center gap-3 p-3 transition-colors rounded-lg mx-4 ${
                      isActive ? "bg-gray-600" : "hover:bg-gray-600"
                    }`}
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.icon}
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </motion.nav>
          )}
        </AnimatePresence>
      </div>

      {/* ===== Main Content ===== */}
      <div className="flex-1 max-h-screen overflow-auto">
        <div className="w-full overflow-y-scrolle pt-20 md:pt-0">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;