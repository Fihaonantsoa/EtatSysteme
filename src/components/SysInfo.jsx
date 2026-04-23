import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  FaDesktop, FaMicrochip, FaMemory, FaHdd, FaNetworkWired, 
  FaBatteryFull, FaDocker, FaUserFriends 
} from 'react-icons/fa';
import { SiNvidia } from 'react-icons/si';
import { MdOutlineDeviceThermostat } from 'react-icons/md';
import { motion } from "framer-motion";

const HOST = "localhost";

const SystemInfo = () => {
  const [system, setSystem] = useState({});
  const [loading, setLoading] = useState(true);

  const fetchSystem = async () => {
    try {
      const res = await axios.get(`http://${HOST}:5000`);
      setSystem(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setSystem({ error: 'Impossible de récupérer les infos' });
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSystem();
  }, []);

  if (loading) return (
    <div className='flex-col justify-center mt-5 items-center text-center'>
      Chargement des informations système...
      <div className='flex justify-center mt-5 items-center'>
        <div className="w-60 bg-gray-200 rounded-full h-3 overflow-hidden relative max-w-60">
          <div className="absolute h-3 w-20 bg-blue-500 rounded-full animate-slide"></div>
        </div>
      </div>
    </div>
  );

  // Petit composant pour afficher label + valeur
  const InfoLine = ({ label, value }) => (
    <p className="flex items-center space-x-2 my-2">
      <span className="block text-xs px-2 py-1 text-gray-800 rounded-full bg-blue-300 min-w-[80px] text-center">
        {label}
      </span>
      <span className="text-sm text-gray-700">{value || "N/A"}</span>
    </p>
  );

    const Card = ({ icon: Icon, title, children }) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}         // point de départ (invisible + décalé en bas)
        animate={{ opacity: 1, y: 0 }}          // animation vers visible + position normale
        transition={{ duration: 0.6, ease: "easeOut" }} // fluidité
        whileHover={{ scale: 1.03, y: -5, boxShadow: "0 10px 25px rgba(0,0,0,0.15)" }} // hover animé
        className="bg-white shadow-md rounded-2xl p-4 border-b-4 border-blue-400"
    >
        <h2 className="font-semibold flex items-center text-lg mb-3">
        <Icon className='mr-3 text-blue-600' /> {title}
        </h2>
        <div className="space-y-2">{children}</div>
    </motion.div>
    );


  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-center mb-6">Informations du système</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        <Card icon={FaDesktop} title="Système">
          <InfoLine label="Fabricant" value={system.system?.manufacturer} />
          <InfoLine label="Modèle" value={system.system?.model} />
          <InfoLine label="Série" value={system.system?.serial} />
        </Card>

        <Card icon={FaMicrochip} title="OS">
          <InfoLine label="Nom" value={system.os?.distro} />
          <InfoLine label="Version" value={system.os?.release} />
          <InfoLine label="Arch" value={system.os?.arch} />
        </Card>

        <Card icon={FaMicrochip} title="CPU">
          <InfoLine label="Marque" value={`${system.cpu?.manufacturer} ${system.cpu?.brand}`} />
          <InfoLine label="Cœurs" value={system.cpu?.cores} />
          <InfoLine label="Threads" value={system.cpu?.physicalCores} />
          <InfoLine label="Charge" value={`${system.cpuLoad?.currentLoad?.toFixed(2)} %`} />
        </Card>

        <Card icon={FaMemory} title="Mémoire">
          <InfoLine label="Total" value={`${(system.mem?.total / 1e9).toFixed(2)} GB`} />
          <InfoLine label="Libre" value={`${(system.mem?.free / 1e9).toFixed(2)} GB`} />
          <InfoLine label="Utilisée" value={`${((system.mem?.active / system.mem?.total) * 100).toFixed(1)} %`} />
        </Card>

        <Card icon={FaHdd} title="Disques">
          {system.fs?.map((disk, i) => (
            <div key={i} className="border-t pt-2">
              <InfoLine label="Périphérique" value={disk.fs} />
              <InfoLine label="Taille" value={`${(disk.size / 1e9).toFixed(1)} GB`} />
              <InfoLine label="Utilisé" value={`${disk.use}%`} />
            </div>
          ))}
        </Card>

        <Card icon={FaNetworkWired} title="Réseau">
          {system.network?.map((net, i) => (
            <div key={i} className="border-t pt-2">
              <InfoLine label="Interface" value={net.iface} />
              <InfoLine label="IP" value={net.ip4} />
              <InfoLine label="MAC" value={net.mac} />
            </div>
          ))}
        </Card>

        <Card icon={MdOutlineDeviceThermostat} title="Température CPU">
          <InfoLine label="Température" value={`${system.temperature?.main} °C`} />
        </Card>

        <Card icon={SiNvidia} title="Carte graphique">
          {system.graphics?.controllers?.map((gpu, i) => (
            <div key={i} className="border-t pt-2">
              <InfoLine label="Modèle" value={`${gpu.vendor} ${gpu.model}`} className="mb-2" />
              <InfoLine label="VRAM" value={`${(gpu.vram / 1024).toFixed(1)} GB`} />
            </div>
          ))}
        </Card>

        <Card icon={FaUserFriends} title="Utilisateurs">
          {system.users?.map((u, i) => (
            <InfoLine key={i} label="Utilisateur" value={`${u.user} (TTY: ${u.tty})`} />
          ))}
        </Card>

        <Card icon={FaBatteryFull} title="Batterie">
          <InfoLine label="Présente" value={system.battery?.hasBattery ? "Oui" : "Non"} />
          {system.battery?.hasBattery && (
            <>
              <InfoLine label="Charge" value={`${system.battery?.percent}%`} />
              <InfoLine label="En charge" value={system.battery?.isCharging ? "Oui" : "Non"} />
            </>
          )}
        </Card>

        <Card icon={FaDocker} title="Docker">
          <InfoLine label="Containers" value={system.docker?.containers} />
          <InfoLine label="Images" value={system.docker?.images} />
        </Card>

      </div>
    </div>
  );
};

export default SystemInfo;
