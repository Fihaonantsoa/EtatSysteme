// const express = require("express");
// const cors = require("cors");
// const os = require("os");
// const osu = require("os-utils");

// const app = express();
// const PORT = 5000;

// app.use(cors());

// app.get("/api/systeme/full", async (req, res) => {
//   try {
//     // Système
//     const systeme = {
//       name: os.type() || "irrecuperable",
//       version: os.release() || "irrecuperable",
//       architecture: os.arch() || "irrecuperable",
//     };

//     // Ressources
//     const ressources = {
//       totalMemory: (os.totalmem() / 1024 / 1024 / 1024).toFixed(2) + " GB",
//       freeMemory: (os.freemem() / 1024 / 1024 / 1024).toFixed(2) + " GB",
//       cpu: os.cpus()[0]?.model || "irrecuperable",
//       cpuCores: os.cpus()?.length || "irrecuperable",
//     };

//     // Mesures fictives (pour test)
//     const mesures = [
//       { type: "CPU Usage", value: await new Promise(r => osu.cpuUsage(r)) },
//       { type: "Free Memory", value: (os.freemem() / 1024 / 1024 / 1024).toFixed(2) + " GB" },
//     ];

//     // Alertes fictives
//     const alertes = [
//       { type: "Température élevée", gravite: "Haute", etat: "Active" },
//       { type: "Mémoire faible", gravite: "Moyenne", etat: "Résolue" },
//     ];

//     // Logs fictifs
//     const logs = [
//       { type: "INFO", message: "Démarrage du système", source: "Kernel" },
//       { type: "WARN", message: "Charge CPU élevée", source: "Monitor" },
//     ];

//     // Erreurs fictives
//     const erreurs = [
//       { code: "ERR500", description: "Erreur interne serveur", gravite: "Critique" },
//       { code: "ERR404", description: "Ressource introuvable", gravite: "Moyenne" },
//     ];

//     res.json({ systeme, ressources, mesures, alertes, logs, erreurs });

//   } catch (err) {
//     console.error(err);
//     res.json({ systeme: "irrecuperable", ressources: "irrecuperable", mesures: [], alertes: [], logs: [], erreurs: [] });
//   }
// });

// app.listen(PORT, () => console.log(`API système running on http://localhost:${PORT}`));


// system-api/index.js
const express = require("express");
const os = require("os");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());

// Route pour les infos du système
app.get("/api/systeme/os", (req, res) => {
  try {
    const memTotal = (os.totalmem() / 1024 / 1024 / 1024).toFixed(2) + " GB";
    const cpuInfo = os.cpus()[0]?.model || "irrecuperable";

    const data = {
      name: os.type() || "irrecuperable",
      version: os.release() || "irrecuperable",
      architecture: os.arch() || "irrecuperable",
      memory: memTotal,
      cpu: cpuInfo,
    };

    res.json(data);
  } catch (err) {
    console.error(err);
    res.json({
      name: "irrecuperable",
      version: "irrecuperable",
      architecture: "irrecuperable",
      memory: "irrecuperable",
      cpu: "irrecuperable",
    });
  }
});

app.listen(PORT, () => {
  console.log(`API système en cours d'exécution sur http://localhost:${PORT}`);
});
