import React, { useEffect, useState, useRef } from "react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { FaMicrochip } from "react-icons/fa";

export default function CpuUsageChart() {
    const [data, setData] = useState([]);
    const [currentUsage, setCurrentUsage] = useState(0);
    const intervalRef = useRef(null);

    const fetchCpuUsage = async () => {
        try {
            const res = await fetch("http://localhost:3001/cpu");
            const json = await res.json();
            return parseFloat(json.usage);
        } catch (err) {
            console.error("Erreur API CPU:", err);
            return 0;
        }
    };

    useEffect(() => {
        intervalRef.current = setInterval(async () => {
            const now = new Date();
            const usage = await fetchCpuUsage();
            setCurrentUsage(usage);
            const newPoint = {
                time: `${now.getHours()}:${now.getMinutes()}:${now.getSeconds()}`,
                usage,
            };
            setData(prev => {
                const updated = [...prev, newPoint];
                if (updated.length > 20) updated.shift();
                return updated;
            });
        }, 5000);

        return () => clearInterval(intervalRef.current);
    }, []);

    const getStatusColor = (usage) => {
        if (usage < 50) return "bg-green-500";
        if (usage < 80) return "bg-yellow-500";
        return "bg-red-500";
    };

    return (
        <div className="flex justify-center items-center w-full min-h-screen">
            <div className="w-full max-w-3xl mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100 flex items-center gap-2">
                        <FaMicrochip className="text-indigo-500" /> Utilisation CPU
                    </h2>
                    <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-500 dark:text-gray-400">Mise à jour toutes les 5s</span>
                        <div className={`w-4 h-4 rounded-full ${getStatusColor(currentUsage)}`} title={`CPU: ${currentUsage.toFixed(3)}%`} />
                    </div>
                </div>
                <div className="text-center text-lg font-semibold text-gray-700 dark:text-gray-200 mb-4">
                    {currentUsage.toFixed(3)}%
                </div>
                <div style={{ width: "100%", height: 300 }}>
                    <ResponsiveContainer>
                        <AreaChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" className="stroke-gray-300 dark:stroke-gray-600" />
                            <XAxis dataKey="time" tick={{ fontSize: 12 }} />
                            <YAxis domain={['auto', 'auto']} tickFormatter={v => v.toFixed(2) + "%"} tick={{ fontSize: 12 }} />
                            <Tooltip formatter={value => `${parseFloat(value).toFixed(3)}%`} />
                            <Area type="monotone" dataKey="usage" stroke="#6366F1" fill="#6366F1" fillOpacity={0.3} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
}

// import React, { useEffect, useState, useRef } from "react"; 
// import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts"; 
// import { FaMicrochip } from "react-icons/fa";

// // Composant avec API Node.js + Tailwind + React Icons + indicateur CPU + haute précision 
// export default function CpuUsageChart() { 
//     const [data, setData] = useState([]); 
//     const [currentUsage, setCurrentUsage] = useState(0); 
//     const intervalRef = useRef(null);
 
//     const fetchCpuUsage = async () => { 
//         try { 
//             const res = await fetch("http://localhost:3001/cpu"); 
//             const json = await res.json(); 
//             console.log(json.usage);
//             return parseFloat(json.usage); 
//         } catch (err) { 
//             console.error("Erreur API CPU:", err); 
//             return 0; 
//         } 
//     };

//     useEffect(() => { 
//         intervalRef.current = setInterval(async () => { 
//             const now = new Date(); 
//             const usage = await fetchCpuUsage(); 
//             setCurrentUsage(usage); 
//             const newPoint = { 
//                 time: `${now.getHours()}:${now.getMinutes()}:${now.getSeconds()}`, 
//                 usage, 
//             }; 
//             setData((prev) => { 
//                 const updated = [...prev, newPoint]; 
//                 if (updated.length > 20) updated.shift(); 
//                 return updated; 
//             }); 
//         }, 5000);
        
//         return () => clearInterval(intervalRef.current);
//     }, []);

// // Déterminer la couleur de l’indicateur 
//     const getStatusColor = (usage) => { 
//         if (usage < 50) return "bg-green-500"; 
//         if (usage < 80) return "bg-yellow-500"; 
//         return "bg-red-500"; 
//     };

//     return ( 
//     <div className="flex justify-center items-center w-full min-h-screen">
//         <div className="w-full max-w-3xl mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6"> 
//             <div className="flex items-center justify-between mb-4"> 
//                 <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100 flex items-center gap-2"> 
//                     <FaMicrochip className="text-indigo-500" /> Utilisation CPU 
//                 </h2> 
//                 <div className="flex items-center gap-2"> 
//                     <span className="text-sm text-gray-500 dark:text-gray-400"> 
//                         Mise à jour toutes les 5s 
//                     </span> 
//                     <div 
//                     className={`w-4 h-4 rounded-full ${getStatusColor(currentUsage)}`} 
//                     title={`CPU: ${currentUsage.toFixed(3)}%`} 
//                     ></div> 
//                 </div> 
//             </div>
//             <div className="text-center text-lg font-semibold text-gray-700 dark:text-gray-200 mb-4">
//                 {currentUsage.toFixed(3)}%
//             </div>
//             <div style={{ width: "100%", height: 300 }}>
//                 <ResponsiveContainer>
//                 <LineChart data={data}>
//                     <CartesianGrid strokeDasharray="3 3" className="stroke-gray-300 dark:stroke-gray-600" />
//                     <XAxis dataKey="time" tick={{ fontSize: 12 }} />
//                     <YAxis
//                     domain={["auto", "auto"]}
//                     tickFormatter={(v) => v.toFixed(2) + "%"}
//                     tick={{ fontSize: 12 }}
//                     />
//                     <Tooltip formatter={(value) => `${parseFloat(value).toFixed(3)}%`} />
//                     <Line type="monotone" dataKey="usage" stroke="#6366F1" strokeWidth={2} dot={false} />
//                 </LineChart>
//                 </ResponsiveContainer>
//             </div>
//         </div>
//     </div>
//     ); 
// }