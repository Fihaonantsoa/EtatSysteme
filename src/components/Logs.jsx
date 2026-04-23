import React, { useEffect, useState } from "react";

export default function DiskLogs() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const res = await fetch("http://localhost:3002/disklogs");
        const json = await res.json();
        setLogs(Array.isArray(json) ? json.reverse() : []);
      } catch (err) {
        console.error("Erreur récupération logs disque :", err);
      }
    };

    fetchLogs();
    const interval = setInterval(fetchLogs, 10000); // toutes les 10 secondes
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md max-w-4xl mx-auto">
      <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-100">Logs Disque</h2>
      <div className="overflow-y-auto max-h-96">
        {logs.map((log, index) => (
          <div key={index} className="mb-2 p-2 border-b border-gray-200 dark:border-gray-700">
            <div className="text-sm text-gray-500 dark:text-gray-400">{log.TimeCreated}</div>
            <div className="text-sm font-semibold text-gray-700 dark:text-gray-200">ID: {log.Id}</div>
            <div className="text-sm text-gray-600 dark:text-gray-300">{log.Message}</div>
          </div>
        ))}
      </div>
    </div>
  );
}