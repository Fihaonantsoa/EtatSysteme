import React, { useState, useEffect } from "react";

const SystemDashboard = () => {
  const [data, setData] = useState(null);

  const fetchSystemData = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/systeme/os");
      const json = await response.json();
      setData(json);
    } catch (error) {
      console.error("Impossible de récupérer les données:", error);
    }
  };

  useEffect(() => {
    fetchSystemData();
    return ;
  }, []);

  if (!data) return <div>Chargement...</div>;

  return (
    <div className="p-6 text-start">
      <h1 className="text-2xl font-bold mb-4">Tableau de bord du système</h1>

      <section className="mb-4">
        <h2 className="font-semibold text-xl">Système</h2>
        <pre>{JSON.stringify(data.systeme, null, 2)}</pre>
      </section>

      <section className="mb-4">
        <h2 className="font-semibold text-xl">Ressources</h2>
        <pre>{JSON.stringify(data.ressources, null, 2)}</pre>
      </section>

      <section className="mb-4">
        <h2 className="font-semibold text-xl">Mesures</h2>
        <pre>{JSON.stringify(data.mesures, null, 2)}</pre>
      </section>

      <section className="mb-4">
        <h2 className="font-semibold text-xl">Alertes</h2>
        <pre>{JSON.stringify(data.alertes, null, 2)}</pre>
      </section>

      <section className="mb-4">
        <h2 className="font-semibold text-xl">Logs</h2>
        <pre>{JSON.stringify(data.logs, null, 2)}</pre>
      </section>

      <section className="mb-4">
        <h2 className="font-semibold text-xl">Erreurs</h2>
        <pre>{JSON.stringify(data.erreurs, null, 2)}</pre>
      </section>
    </div>
  );
};

export default SystemDashboard;
