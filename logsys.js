const express = require('express');
const { spawn } = require('child_process');
const app = express();
const port = 3001;

app.get('/events', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  const ps = spawn('powershell.exe', [
    '-Command',
    `
    $lastTime = Get-Date
    while ($true) {
        Get-WinEvent -LogName System |
        Where-Object { $_.TimeCreated -gt $lastTime } |
        ForEach-Object { "$($_.TimeCreated) - $($_.LevelDisplayName) - $($_.Message)" }
        $lastTime = Get-Date
        Start-Sleep -Seconds 2
    }
    `
  ]);

  ps.stdout.on('data', (data) => {
    const lines = data.toString().split(/\r?\n/).filter(Boolean);
    lines.forEach(line => res.write(`data: ${line}\n\n`));
  });

  ps.stderr.on('data', (data) => console.error('PS Error:', data.toString()));
  req.on('close', () => { ps.kill(); res.end(); });
});

app.listen(port, () => console.log(`API en écoute sur http://localhost:${port}`));


// const express = require("express");
// const { spawn } = require("child_process");
// const WebSocket = require("ws");

// const app = express();
// const PORT = 5000;

// // WebSocket server
// const wss = new WebSocket.Server({ noServer: true });

// app.get("/", (req, res) => {
//   res.send("API Logs Windows Running...");
// });

// const server = app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });

// server.on("upgrade", (request, socket, head) => {
//   wss.handleUpgrade(request, socket, head, (ws) => {
//     wss.emit("connection", ws, request);
//   });
// });

// wss.on("connection", (ws) => {
//   console.log("Client connected");

//   // PowerShell command to tail system event logs
//   const ps = spawn("powershell.exe", [
//     "-Command",
//     "Get-EventLog -LogName System -Newest 10 -Wait | ForEach-Object { $_.TimeGenerated.ToString() + ' ' + $_.EntryType + ' ' + $_.Message }"
//   ]);

//   ps.stdout.on("data", (data) => {
//     ws.send(data.toString());
//   });

//   ps.stderr.on("data", (data) => {
//     ws.send("ERROR: " + data.toString());
//   });

//   ws.on("close", () => {
//     console.log("Client disconnected");
//     ps.kill();
//   });
// });



// const express = require("express");
// const { spawn } = require("child_process");
// const WebSocket = require("ws");

// const app = express();
// const PORT = 5000;

// // WebSocket server
// const wss = new WebSocket.Server({ noServer: true });

// // Serve a simple test endpoint
// app.get("/", (req, res) => {
//   res.send("API Logs System Running...");
// });

// // Upgrade HTTP to WebSocket
// const server = app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });

// server.on("upgrade", (request, socket, head) => {
//   wss.handleUpgrade(request, socket, head, (ws) => {
//     wss.emit("connection", ws, request);
//   });
// });

// // When a client connects
// wss.on("connection", (ws) => {
//   console.log("Client connected");

//   // Example: tail system logs (Linux)
//   const tail = spawn("tail", ["-f", "/var/log/syslog"]); // change path if needed

//   tail.stdout.on("data", (data) => {
//     ws.send(data.toString());
//   });

//   tail.stderr.on("data", (data) => {
//     ws.send("ERROR: " + data.toString());
//   });

//   ws.on("close", () => {
//     console.log("Client disconnected");
//     tail.kill();
//   });
// });
