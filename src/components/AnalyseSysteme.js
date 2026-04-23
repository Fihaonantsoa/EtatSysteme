// src/components/AnalyseSysteme.js
import React, { useState } from "react";

const AnalyseSysteme = () => {
  const [resultat, setResultat] = useState(null);

  const lancerAnalyse = () => {
    // Simulation des données venant du serveur
    const data = {
      systeme: {
        Nom: "Serveur Web",
        Adresse_IP: "192.168.1.10",
        OS: "Linux Ubuntu",
        Localisation: "Data Center 1",
      },
      ressource: [
        { ID_Ressource: 1, Type_Ressource: "CPU", Capacite_Total: 8, Unite_Mesure: "Cores" },
        { ID_Ressource: 2, Type_Ressource: "RAM", Capacite_Total: 32, Unite_Mesure: "GB" },
      ],
      mesure: [
        { ID_Mesure: 1, ID_Ressource: 1, Valeur: 65.5, Date_Heure: "2025-08-12 17:22:48" },
        { ID_Mesure: 2, ID_Ressource: 2, Valeur: 23.75, Date_Heure: "2025-08-12 17:22:48" },
      ],
      alerte: [
        { ID_Alerte: 1, Type_Alerte: "Température élevée", Gravite: "Haute", Etat: "Active", Date_Heure: "2025-08-12 17:22:48" },
      ],
      erreur: [
        { ID_Erreur: 1, Code_Erreur: "ERR500", Description: "Erreur interne serveur", Gravite: "Critique", Date_Heure: "2025-08-12 17:22:48" },
      ],
      log: [
        { ID_Log: 1, Type_Log: "INFO", Message: "Démarrage du système", Source: "Kernel", Date_Heure: "2025-08-12 17:22:48" },
      ],
    };
    setResultat(data);
  };

  return (
    <div className="p-6">
      <button
        onClick={lancerAnalyse}
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
      >
        Lancer l'analyse du système
      </button>

      {resultat && (
        <div className="mt-6 p-4 bg-gray-100 rounded-lg shadow-md max-h-[500px] overflow-y-auto">
          <h2 className="text-xl font-bold mb-4">Résultats de l'analyse</h2>

          <div className="mb-4">
            <h3 className="font-semibold">Système</h3>
            <p>Nom: {resultat.systeme.Nom}</p>
            <p>IP: {resultat.systeme.Adresse_IP}</p>
            <p>OS: {resultat.systeme.OS}</p>
            <p>Localisation: {resultat.systeme.Localisation}</p>
          </div>

          <div className="mb-4">
            <h3 className="font-semibold">Ressources</h3>
            <ul className="list-disc list-inside">
              {resultat.ressource.map((r) => (
                <li key={r.ID_Ressource}>
                  {r.Type_Ressource}: {r.Capacite_Total} {r.Unite_Mesure}
                </li>
              ))}
            </ul>
          </div>

          <div className="mb-4">
            <h3 className="font-semibold">Mesures</h3>
            <ul className="list-disc list-inside">
              {resultat.mesure.map((m) => (
                <li key={m.ID_Mesure}>
                  Ressource {m.ID_Ressource}: {m.Valeur} à {m.Date_Heure}
                </li>
              ))}
            </ul>
          </div>

          <div className="mb-4">
            <h3 className="font-semibold">Alertes</h3>
            <ul className="list-disc list-inside">
              {resultat.alerte.map((a) => (
                <li key={a.ID_Alerte}>
                  {a.Type_Alerte} ({a.Gravite}) - {a.Etat} à {a.Date_Heure}
                </li>
              ))}
            </ul>
          </div>

          <div className="mb-4">
            <h3 className="font-semibold">Erreurs</h3>
            <ul className="list-disc list-inside">
              {resultat.erreur.map((e) => (
                <li key={e.ID_Erreur}>
                  {e.Code_Erreur}: {e.Description} ({e.Gravite}) à {e.Date_Heure}
                </li>
              ))}
            </ul>
          </div>

          <div className="mb-4">
            <h3 className="font-semibold">Logs</h3>
            <ul className="list-disc list-inside">
              {resultat.log.map((l) => (
                <li key={l.ID_Log}>
                  [{l.Type_Log}] {l.Message} (Source: {l.Source}) à {l.Date_Heure}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default AnalyseSysteme;
