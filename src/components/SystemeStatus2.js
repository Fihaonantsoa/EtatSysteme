// // src/components/SystemeStatus.js
// import React, { useState, useEffect } from "react";
// import Swal from "sweetalert2";

// const SystemeStatus = () => {
//   const [systeme, setSysteme] = useState(null);

//   const fetchSysteme = async () => {
//     try {
//       const response = await fetch("http://localhost/systemctl/api/systeme/status.php");
//       if (!response.ok) throw new Error("Erreur réseau");
//       const data = await response.json();
//       setSysteme(data);
//     } catch (error) {
//       console.error(error);
//       Swal.fire({
//         icon: "error",
//         title: "Erreur",
//         text: "Impossible de récupérer l'état du système",
//       });
//     }
//   };

//   useEffect(() => {
//     fetchSysteme();
//     const interval = setInterval(fetchSysteme, 5000); // actualisation toutes les 5 secondes
//     return () => clearInterval(interval); // nettoyage à la désactivation
//   }, []);

//   if (!systeme) return <p>Chargement...</p>;

//   return (
//     <div className="p-6 bg-gray-100 rounded-lg shadow-md max-w-md mx-auto mt-6">
//       <h2 className="text-xl font-bold mb-4">État du Système</h2>
//       <ul className="space-y-2">
//         <li><strong>Nom de l’hôte :</strong> {systeme.hostname}</li>
//         <li><strong>OS :</strong> {systeme.os}</li>
//         <li>
//           <strong>Charge CPU :</strong>{" "}
//           {systeme.cpu_load !== null ? systeme.cpu_load : "Non disponible sous Windows"}
//         </li>
//         <li><strong>Mémoire utilisée :</strong> {systeme.mem_total} MB</li>
//         <li>
//           <strong>Disque :</strong> {systeme.disk_free} / {systeme.disk_total} GB libres
//         </li>
//       </ul>
//     </div>
//   );
// };

// export default SystemeStatus;
