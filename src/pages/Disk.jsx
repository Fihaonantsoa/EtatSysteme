import React, { useEffect, useState, useRef } from "react"; 
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts"; 
import { FaHdd } from "react-icons/fa";

// Composant Disk I/O avec API Node.js + Tailwind + React Icons + indicateur 
export default function DiskUsageChart() { 
    const [data, setData] = useState([]); 
    const [currentRead, setCurrentRead] = useState(0); 
    const [currentWrite, setCurrentWrite] = useState(0); 
    const intervalRef = useRef(null);

    const fetchDiskUsage = async () => { 
        try { 
            const res = await fetch("http://localhost:3001/disk"); 
            const json = await res.json(); 
            return { read: parseFloat(json.readMBps), write: parseFloat(json.writeMBps) }; 
        } catch (err) { 
            console.error("Erreur API Disk:", err); 
            return { read: 0, write: 0 }; 
        } 
    };

    useEffect(() => { 
        intervalRef.current = setInterval(async () => { 
            const now = new Date(); 
            const { read, write } = await fetchDiskUsage(); 
            setCurrentRead(4); 
            setCurrentWrite(5);

            const newPoint = {
                time: `${now.getHours()}:${now.getMinutes()}:${now.getSeconds()}`,
                read,
                write,
            };

            setData(prev => {
                const updated = [...prev, newPoint];
                if (updated.length > 20) updated.shift();
                return updated;
            });
        }, 5000);

        return () => clearInterval(intervalRef.current);

    }, []);

    const getStatusColor = (value) => { 
        if (value < 50) return "bg-green-500"; 
        if (value < 200) return "bg-yellow-500"; 
        return "bg-red-500"; };

    return ( 
    <div className="flex justify-center items-center w-full min-h-screen">
        <div className="w-full max-w-3xl mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6"> 
            <div className="flex items-center justify-between mb-4"> 
                <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100 flex items-center gap-2"> 
                    <FaHdd className="text-indigo-500" /> Taux de transfert disque 
                </h2> 
                <div className="flex items-center gap-2"> 
                    <span className="text-sm text-gray-500 dark:text-gray-400"> 
                        Mise à jour toutes les 5s 
                    </span> 
                    <div 
                        className={`w-4 h-4 rounded-full ${getStatusColor(currentRead + currentWrite)}`} 
                        title={`Total: ${(currentRead + currentWrite).toFixed(2)} MB/s`} 
                    ></div> 
                </div> 
            </div>

            <div className="text-center text-lg font-semibold text-gray-700 dark:text-gray-200 mb-4">
                Lecture: {currentRead.toFixed(2)} MB/s | Écriture: {currentWrite.toFixed(2)} MB/s
            </div>

            <div style={{ width: "100%", height: 300 }}>
                <ResponsiveContainer>
                <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-gray-300 dark:stroke-gray-600" />
                    <XAxis dataKey="time" tick={{ fontSize: 12 }} />
                    <YAxis
                    domain={["auto", "auto"]}
                    tickFormatter={(v) => v.toFixed(2) + " MB/s"}
                    tick={{ fontSize: 12 }}
                    />
                    <Tooltip formatter={(value) => `${parseFloat(value).toFixed(3)} MB/s`} />
                    <Line type="monotone" dataKey="read" stroke="#6366F1" strokeWidth={2} dot={false} name="Lecture" />
                    <Line type="monotone" dataKey="write" stroke="#F87171" strokeWidth={2} dot={false} name="Écriture" />
                </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    </div>
); }

// import React, { useEffect, useState, useRef } from "react";
// import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
// import { FaMicrochip, FaHdd } from "react-icons/fa";

// export default function SystemMonitorChart() {
//   const [data, setData] = useState([]);
//   const [cpu, setCpu] = useState(0);
//   const [diskRead, setDiskRead] = useState(0);
//   const [diskWrite, setDiskWrite] = useState(0);
//   const intervalRef = useRef(null);

//   const fetchCpu = async () => {
//     try {
//       const res = await fetch("http://localhost:3001/cpu");
//       const json = await res.json();
//       return parseFloat(json.usage);
//     } catch {
//       return 0;
//     }
//   };

//   const fetchDisk = async () => {
//     try {
//       const res = await fetch("http://localhost:3001/disk");
//       const json = await res.json();
//       return { read: parseFloat(json.readMBps), write: parseFloat(json.writeMBps) };
//     } catch {
//       return { read: 0, write: 0 };
//     }
//   };

//   useEffect(() => {
//     intervalRef.current = setInterval(async () => {
//       const now = new Date();
//       const cpuUsage = await fetchCpu();
//       const { read, write } = await fetchDisk();

//       setCpu(cpuUsage);
//       setDiskRead(read);
//       setDiskWrite(write);

//       setData(prev => {
//         const newPoint = { 
//           time: `${now.getHours()}:${now.getMinutes()}:${now.getSeconds()}`, 
//           cpu: cpuUsage, 
//           read, 
//           write 
//         };
//         const updated = [...prev, newPoint];
//         if (updated.length > 20) updated.shift();
//         return updated;
//       });
//     }, 5000);

//     return () => clearInterval(intervalRef.current);
//   }, []);

//   const getColor = (val, thresholds=[50, 80]) => val < thresholds[0] ? "bg-green-500" : val < thresholds[1] ? "bg-yellow-500" : "bg-red-500";

//   return (
//     <div className="w-full max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
//       <div className="flex items-center justify-between mb-4">
//         <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100 flex items-center gap-2">
//           <FaMicrochip className="text-indigo-500" /> CPU & Disk I/O
//         </h2>
//         <div className="flex items-center gap-2">
//           <span className="text-sm text-gray-500 dark:text-gray-400">Mise à jour toutes les 5s</span>
//           <div className={`w-4 h-4 rounded-full ${getColor(cpu)}`} title={`CPU: ${cpu.toFixed(2)}%`} />
//           <div className={`w-4 h-4 rounded-full ${getColor(diskRead+diskWrite, [50,200])}`} title={`Disk: ${(diskRead+diskWrite).toFixed(2)} MB/s`} />
//         </div>
//       </div>

//       <div className="text-center text-lg font-semibold text-gray-700 dark:text-gray-200 mb-4">
//         CPU: {cpu.toFixed(2)}% | Disk: {diskRead.toFixed(2)} MB/s read / {diskWrite.toFixed(2)} MB/s write
//       </div>

//       <div style={{ width: "100%", height: 350 }}>
//         <ResponsiveContainer>
//           <LineChart data={data}>
//             <CartesianGrid strokeDasharray="3 3" className="stroke-gray-300 dark:stroke-gray-600" />
//             <XAxis dataKey="time" tick={{ fontSize: 12 }} />
//             <YAxis domain={['auto','auto']} tick={{ fontSize: 12 }} />
//             <Tooltip formatter={value => typeof value === 'number' ? value.toFixed(3) : value} />
//             <Line type="monotone" dataKey="cpu" stroke="#6366F1" strokeWidth={2} dot={false} name="CPU %" />
//             <Line type="monotone" dataKey="read" stroke="#10B981" strokeWidth={2} dot={false} name="Disk Read MB/s" />
//             <Line type="monotone" dataKey="write" stroke="#F87171" strokeWidth={2} dot={false} name="Disk Write MB/s" />
//           </LineChart>
//         </ResponsiveContainer>
//       </div>
//     </div>
//   );
// }