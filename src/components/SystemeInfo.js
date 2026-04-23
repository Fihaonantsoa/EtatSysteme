import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaDesktop, FaMicrochip, FaMemory, FaHdd, FaNetworkWired, FaBatteryFull, FaDocker, FaUserFriends } from 'react-icons/fa';
import { SiNvidia } from 'react-icons/si';
import { MdOutlineDeviceThermostat } from 'react-icons/md';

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
    return
  }, []);


  if (loading) return (
  <div className='flex-col justify-center mt-5 items-center text-center'>
    Chargement des informations système...
    <div className='flex justify-center mt-5 items-center'>
      <div className="w-60 bg-gray-200 rounded-full h-3 overflow-hidden relative max-w-60">
        <div className="absolute h-3 w-20 bg-blue-500 rounded-full animate-slide"></div>
      </div>
    </div>
  </div>);

  return (
    <div className="p-4 space-y-4 text-start">
      <h1 className="text-2xl font-bold text-center">Informations du système</h1>

      <div>
        <h2 className="font-semibold flex items-center"><FaDesktop className='mr-3'/> Système</h2>
        <pre>{JSON.stringify(system.system, null, 2)}</pre>
      </div>

      <div>
        <h2 className="font-semibold flex items-center"><FaMicrochip className='mr-3' /> OS</h2>
        <pre>{JSON.stringify(system.os, null, 2)}</pre>
      </div>

      <div>
        <h2 className="font-semibold flex items-center"><FaMicrochip className='mr-3'/> CPU</h2>
        <pre>{JSON.stringify(system.cpu, null, 2)}</pre>
        {/* <pre>Charge actuelle : {system.cpuLoad.currentLoad.toFixed(2)}%</pre> */}
      </div>

      <div>
        <h2 className="font-semibold flex items-center"><FaMemory className='mr-3' /> Mémoire</h2>
        <pre>{JSON.stringify(system.mem, null, 2)}</pre>
      </div>

      <div>
        <h2 className="font-semibold flex items-center"><FaHdd className='mr-3' /> Disques</h2>
        <pre>{JSON.stringify(system.disk, null, 2)}</pre>
        <pre>{JSON.stringify(system.fs, null, 2)}</pre>
      </div>

      <div>
        <h2 className="font-semibold flex items-center"><FaNetworkWired className='mr-3' /> Réseau</h2>
        <pre>{JSON.stringify(system.network, null, 2)}</pre>
      </div>

      {/* <div>
        <h2 className="font-semibold items-center">Processus</h2>
        <pre>{JSON.stringify(system.processes, null, 2)}</pre>
      </div> */}

      <div>
        <h2 className="font-semibold flex items-center"><MdOutlineDeviceThermostat className='mr-3'/> Température</h2>
        <pre>{JSON.stringify(system.temperature, null, 2)}</pre>
      </div>

      <div>
        <h2 className="font-semibold flex items-center"><SiNvidia className='mr-3'/> GPU</h2>
        <pre>{JSON.stringify(system.graphics, null, 2)}</pre>
      </div>

      <div>
        <h2 className="font-semibold flex items-center"><FaUserFriends className='mr-3'/> Utilisateurs connectés</h2>
        <pre>{JSON.stringify(system.users, null, 2)}</pre>
      </div>

      <div>
        <h2 className="font-semibold flex items-center"><FaBatteryFull className='mr-3'/> Batterie</h2>
        <pre>{JSON.stringify(system.battery, null, 2)}</pre>
      </div>

      <div>
        <h2 className="font-semibold flex items-center"><FaDocker className='mr-3'/> Docker</h2>
        <pre>{JSON.stringify(system.docker, null, 2)}</pre>
      </div>
    </div>
  );
};

export default SystemInfo;
