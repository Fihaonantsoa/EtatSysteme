// const express = require('express');
// const si = require('systeminformation');
// const cors = require('cors');
// const os = require("os");

// const app = express();
// const PORT = 3001;
// app.use(cors());

// // Fonction pour calculer le % CPU
// function getCpuUsage() {
//   const cpus = os.cpus();
//   let user = 0, nice = 0, sys = 0, idle = 0, irq = 0;
//   for (let cpu of cpus) {
//     user += cpu.times.user;
//     nice += cpu.times.nice;
//     sys += cpu.times.sys;
//     idle += cpu.times.idle;
//     irq += cpu.times.irq;
//   }
//   const total = user + nice + sys + idle + irq;
//   return ((total - idle) / total) * 100; 
// }

// // Endpoint CPU
// app.get("/cpu", (req, res) => {
//   res.json({ usage: getCpuUsage().toFixed(2) });
// });

// // Endpoint Disk I/O (MB/s)
// app.get("/disk", async (req, res) => {
//   try {
//     const io = await si.disksIO();
//     const readMBps = io.rIO / 1024 / 1024;  // Mo depuis boot
//     const writeMBps = io.wIO / 1024 / 1024;
//     res.json({ readMBps: readMBps.toFixed(2), writeMBps: writeMBps.toFixed(2) });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// app.listen(PORT, () => {
//   console.log(`API démarrée sur http://localhost:${PORT}`);
// });

// server.js
const express = require('express');
const si = require('systeminformation');
const cors = require('cors');
const os = require("os");

const app = express();
const PORT = 3001;

app.use(cors());

// Fonction pour calculer le % CPU
function getCpuUsage() {
  const cpus = os.cpus();

  let user = 0;
  let nice = 0;
  let sys = 0;
  let idle = 0;
  let irq = 0;

  for (let cpu of cpus) {
    user += cpu.times.user;
    nice += cpu.times.nice;
    sys += cpu.times.sys;
    idle += cpu.times.idle;
    irq += cpu.times.irq;
  }

  const total = user + nice + sys + idle + irq;
  return ((total - idle) / total) * 100; // % utilisation CPU
}

app.get("/cpu", (req, res) => {
  res.json({ usage: getCpuUsage()});
});

app.listen(PORT, () => {
  console.log(`API CPU démarrée sur http://localhost:${PORT}`);
});


// // server.js
// const express = require('express');
// const cors = require('cors');
// const Shell = require('node-powershell');

// const app = express();
// const PORT = 3002;

// app.use(cors());

// // Endpoint pour récupérer les logs disque Windows
// app.get('/disklogs', async (req, res) => {
//   const ps = new Shell({
//     executionPolicy: 'Bypass',
//     noProfile: true
//   });

//   try {
//     // On filtre les événements système liés au disque (ID 7, 51, 55, 52)
//     const cmd = `
//       Get-WinEvent -LogName System | Where-Object { $_.Id -in 7,51,52,55 } | 
//       Select-Object TimeCreated, Id, Message | 
//       ConvertTo-Json -Compress
//     `;
//     const output = await ps.invoke(cmd);
//     const logs = JSON.parse(output);
//     res.json(logs);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   } finally {
//     ps.dispose();
//   }
// });

// app.listen(PORT, () => {
//   console.log(`API Disk Logs démarrée sur http://localhost:${PORT}`);
// });