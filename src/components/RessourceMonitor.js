import React, { useState, useEffect } from 'react';
import si from 'systeminformation';

const ResourceMonitor = () => {
  const [cpuUsage, setCpuUsage] = useState(0);
  const [memoryUsage, setMemoryUsage] = useState({ used: 0, total: 0 });
  const [diskUsage, setDiskUsage] = useState({ used: 0, total: 0 });
  const [networkUsage, setNetworkUsage] = useState({ rx: 0, tx: 0 });
  const [processes, setProcesses] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      updateStats();
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const updateStats = async () => {
    // CPU
    const cpu = await si.currentLoad();
    setCpuUsage(cpu.currentLoad.toFixed(1));

    // Mémoire
    const mem = await si.mem();
    setMemoryUsage({
      used: (mem.used / 1024 / 1024 / 1024).toFixed(2),
      total: (mem.total / 1024 / 1024 / 1024).toFixed(2)
    });

    // Disque
    const fs = await si.fsSize();
    if (fs.length > 0) {
      setDiskUsage({
        used: (fs[0].used / 1024 / 1024 / 1024).toFixed(2),
        total: (fs[0].size / 1024 / 1024 / 1024).toFixed(2)
      });
    }

    // Réseau
    const net = await si.networkStats();
    if (net.length > 0) {
      setNetworkUsage({
        rx: (net[0].rx_bytes / 1024 / 1024).toFixed(2),
        tx: (net[0].tx_bytes / 1024 / 1024).toFixed(2)
      });
    }

    // Processus
    const processes = await si.processes();
    setProcesses(processes.list.slice(0, 10));
  };

  const ProgressBar = ({ percentage }) => {
    return (
      <div style={{
        width: '100%',
        backgroundColor: '#e0e0e0',
        borderRadius: '5px',
        margin: '5px 0'
      }}>
        <div style={{
          width: `${percentage}%`,
          height: '20px',
          backgroundColor: percentage > 80 ? '#ff4d4d' : '#4CAF50',
          borderRadius: '5px',
          textAlign: 'center',
          color: 'white',
          lineHeight: '20px'
        }}>
          {percentage}%
        </div>
      </div>
    );
  };

  return (
    <div style={{
      fontFamily: 'Arial, sans-serif',
      maxWidth: '800px',
      margin: '0 auto',
      padding: '20px',
      backgroundColor: '#f5f5f5',
      borderRadius: '10px'
    }}>
      <h2 style={{ textAlign: 'center', color: '#333' }}>Moniteur de ressources</h2>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '20px',
        marginBottom: '20px'
      }}>
        {/* CPU */}
        <div style={{
          backgroundColor: 'white',
          padding: '15px',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <h3>CPU</h3>
          <ProgressBar percentage={cpuUsage} />
          <p>Utilisation: {cpuUsage}%</p>
        </div>

        {/* Mémoire */}
        <div style={{
          backgroundColor: 'white',
          padding: '15px',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <h3>Mémoire</h3>
          <ProgressBar percentage={(memoryUsage.used / memoryUsage.total * 100).toFixed(1)} />
          <p>Utilisé: {memoryUsage.used} Go / {memoryUsage.total} Go</p>
        </div>

        {/* Disque */}
        <div style={{
          backgroundColor: 'white',
          padding: '15px',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <h3>Disque (C:)</h3>
          <ProgressBar percentage={(diskUsage.used / diskUsage.total * 100).toFixed(1)} />
          <p>Utilisé: {diskUsage.used} Go / {diskUsage.total} Go</p>
        </div>

        {/* Réseau */}
        <div style={{
          backgroundColor: 'white',
          padding: '15px',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <h3>Réseau</h3>
          <p>Reçu: {networkUsage.rx} Mo</p>
          <p>Envoyé: {networkUsage.tx} Mo</p>
        </div>
      </div>

      {/* Processus */}
      <div style={{
        backgroundColor: 'white',
        padding: '15px',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <h3>Processus (Top 10)</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: '#f2f2f2' }}>
              <th style={{ padding: '8px', textAlign: 'left' }}>Nom</th>
              <th style={{ padding: '8px', textAlign: 'left' }}>PID</th>
              <th style={{ padding: '8px', textAlign: 'left' }}>CPU %</th>
              <th style={{ padding: '8px', textAlign: 'left' }}>Mémoire %</th>
            </tr>
          </thead>
          <tbody>
            {processes.map((proc, i) => (
              <tr key={i} style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '8px' }}>{proc.name}</td>
                <td style={{ padding: '8px' }}>{proc.pid}</td>
                <td style={{ padding: '8px' }}>{proc.cpu.toFixed(1)}</td>
                <td style={{ padding: '8px' }}>{proc.mem.toFixed(1)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ResourceMonitor;