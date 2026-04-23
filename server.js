// server.js
const express = require('express');
const si = require('systeminformation');
const cors = require('cors');

const app = express();
const port = 5000;

app.use(cors());

// Endpoint pour récupérer toutes les infos du système
app.get('/', async (req, res) => {
  try {
    const data = {
      system: await si.system(),            // info système : fabricant, modèle
      os: await si.osInfo(),                // OS info : version, arch
      cpu: await si.cpu(),                  // CPU info : marque, nombre coeurs
      cpuLoad: await si.currentLoad(),      // charge CPU en %
      mem: await si.mem(),                  // RAM totale et libre
      disk: await si.diskLayout(),          // info disques
      fs: await si.fsSize(),                // espace disque utilisé
      network: await si.networkInterfaces(),// interfaces réseau
      processes: await si.processes(),      // processus en cours
      battery: await si.battery(),          // batterie (si portable)
      graphics: await si.graphics(),        // GPU
      temperature: await si.cpuTemperature(),// température CPU/GPU
      users: await si.users(),              // utilisateurs connectés
      time: await si.time(),                // uptime et horloge
      docker: await si.dockerInfo()         // info docker si installé
    };

    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Impossible de récupérer les infos système' });
  }
});

app.listen(port, () => {
  console.log(`Server Node API running on http://localhost:${port}`);
});





// // server.js
// const express = require("express");
// const si = require("systeminformation");
// const cors = require("cors");

// const app = express();
// const PORT = 5000;

// app.use(cors());
// app.use(express.json());

// // Route pour récupérer l'état du système
// app.get("/", async (req, res) => {
//   try {
//     const cpu = await si.cpu();
//     const mem = await si.mem();
//     const osInfo = await si.osInfo();
//     const disk = await si.fsSize();
//     const network = await si.networkInterfaces();

//     res.json({
//       cpu: cpu,
//       memory: mem,
//       os: osInfo,
//       disk: disk,
//       network: network,
//     });
//   } catch (err) {
//     console.error(err);
//     res.json({ error: "Impossible de récupérer l'état du système" });
//   }
// });

// app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
