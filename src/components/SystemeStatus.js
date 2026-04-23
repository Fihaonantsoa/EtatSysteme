// src/components/SystemStatus.js
import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";

const SystemStatus = () => {
  const [systemInfo, setSystemInfo] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchSystem = async () => {
    setLoading(true);
    try {
      const response = await fetch("http://localhost:5000/api/systeme/status"); // ton API
      const data = await response.json();
      setSystemInfo(data);
    } catch (err) {
      console.error(err);
      setSystemInfo({
        systeme: "irrecuperable",
        ressources: [],
        mesures: [],
        alertes: [],
        erreurs: [],
        logs: [],
      });
      // Swal.fire("Erreur", "Impossible de récupérer l'état du système", "error");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchSystem();
    const interval = setInterval(fetchSystem, 5000); // rafraîchit toutes les 5s
    return () => clearInterval(interval);
  }, []);

  if (loading) return <div className="text-center p-4">Chargement...</div>;

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold">État du système</h2>

      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-semibold">Système</h3>
        <pre>{JSON.stringify(systemInfo?.systeme || "irrecuperable", null, 2)}</pre>
      </div>

      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-semibold">Ressources</h3>
        <pre>{JSON.stringify(systemInfo?.ressources || [], null, 2)}</pre>
      </div>

      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-semibold">Mesures</h3>
        <pre>{JSON.stringify(systemInfo?.mesures || [], null, 2)}</pre>
      </div>

      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-semibold">Alertes</h3>
        <pre>{JSON.stringify(systemInfo?.alertes || [], null, 2)}</pre>
      </div>

      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-semibold">Erreurs</h3>
        <pre>{JSON.stringify(systemInfo?.erreurs || [], null, 2)}</pre>
      </div>

      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-semibold">Logs</h3>
        <pre>{JSON.stringify(systemInfo?.logs || [], null, 2)}</pre>
      </div>

      <button
        onClick={fetchSystem}
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
      >
        Actualiser
      </button>
    </div>
  );
};

export default SystemStatus;



// import React, { useEffect, useState } from "react";
// import Swal from "sweetalert2";

// const SystemStatus = () => {
//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(true);

//   // Fonction pour fetcher les données
//   const fetchStatus = async () => {
//     try {
//       const response = await fetch("/systemctl/api/systeme/status.php");
//       if (!response.ok) throw new Error("Erreur lors du fetch");
//       const result = await response.json();
//       setData(result);
//       setLoading(false);
//     } catch (error) {
//       console.error(error);
//       Swal.fire("Erreur", "Impossible de récupérer l'état du système", "error");
//     }
//   };

//   useEffect(() => {
//     fetchStatus();
//     const interval = setInterval(fetchStatus, 5000); // Rafraîchissement toutes les 5s
//     return () => clearInterval(interval);
//   }, []);

//   if (loading) return <div className="text-center mt-10">Chargement...</div>;

//   return (
//     <div className="p-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      
//       {/* Système */}
//       <div className="bg-blue-100 p-4 rounded shadow hover:shadow-lg transition">
//         <h2 className="font-bold mb-2">Système</h2>
//         <p><b>Hostname:</b> {data.systeme.hostname}</p>
//         <p><b>OS:</b> {data.systeme.os}</p>
//         <p><b>PHP:</b> {data.systeme.php_version}</p>
//         <p><b>Uptime:</b> {data.systeme.uptime}</p>
//       </div>

//       {/* CPU */}
//       <div className="bg-green-100 p-4 rounded shadow hover:shadow-lg transition">
//         <h2 className="font-bold mb-2">CPU</h2>
//         <p><b>Load Avg (1,5,15 min):</b> {data.cpu.load_avg.join(", ")}</p>
//         <p><b>Cores:</b> {data.cpu.cores}</p>
//       </div>

//       {/* RAM */}
//       <div className="bg-yellow-100 p-4 rounded shadow hover:shadow-lg transition">
//         <h2 className="font-bold mb-2">RAM</h2>
//         <p><b>Total:</b> {data.ram.total} MB</p>
//         <p><b>Disponible:</b> {data.ram.available} MB</p>
//       </div>

//       {/* Disques */}
//       <div className="bg-purple-100 p-4 rounded shadow hover:shadow-lg transition">
//         <h2 className="font-bold mb-2">Disques</h2>
//         {data.disques.map((d, i) => (
//           <div key={i} className="mb-2">
//             <p><b>Path:</b> {d.path}</p>
//             <p><b>Total:</b> {Math.round(d.total/1024/1024)} MB</p>
//             <p><b>Libre:</b> {Math.round(d.free/1024/1024)} MB</p>
//             <p><b>Utilisé:</b> {Math.round(d.used/1024/1024)} MB</p>
//           </div>
//         ))}
//       </div>

//       {/* Alertes */}
//       <div className="bg-red-100 p-4 rounded shadow hover:shadow-lg transition">
//         <h2 className="font-bold mb-2">Alertes</h2>
//         {data.alertes.map((a, i) => (
//           <p key={i}><b>{a.type}</b> - {a.niveau} - {a.etat}</p>
//         ))}
//       </div>

//       {/* Erreurs */}
//       <div className="bg-pink-100 p-4 rounded shadow hover:shadow-lg transition">
//         <h2 className="font-bold mb-2">Erreurs</h2>
//         {data.erreurs.map((e, i) => (
//           <p key={i}><b>{e.code}</b>: {e.desc} ({e.niveau})</p>
//         ))}
//       </div>

//       {/* Logs */}
//       <div className="bg-gray-100 p-4 rounded shadow hover:shadow-lg transition">
//         <h2 className="font-bold mb-2">Logs</h2>
//         {data.logs.map((l, i) => (
//           <p key={i}><b>{l.type}</b>: {l.message} ({l.source})</p>
//         ))}
//       </div>

//     </div>
//   );
// };

// export default SystemStatus;
