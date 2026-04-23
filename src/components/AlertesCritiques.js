import React, { useState, useEffect, useRef } from "react";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import axios from "axios";

const MySwal = withReactContent(Swal);

export default function AlertesCritiques() {
  const [alertes, setAlertes] = useState([]);
  const previousAlertesRef = useRef([]);
  const audioRef = useRef(null);

  // Charger les alertes critiques
  const fetchAlertes = async () => {
    try {
      const res = await axios.get("http://localhost/api/erreur.php?action=getCritiques");
      if (res.data.status === "success") {
        const nouvellesAlertes = res.data.data;

        // Détection de nouvelles alertes
        if (nouvellesAlertes.length > previousAlertesRef.current.length) {
          const difference = nouvellesAlertes.filter(
            (a) => !previousAlertesRef.current.some((old) => old.ID_Erreur === a.ID_Erreur)
          );

          if (difference.length > 0) {
            jouerAlerte();
            MySwal.fire({
              title: "🚨 Nouvelle alerte critique !",
              text: difference.map((a) => `${a.Code_Erreur} - ${a.Description}`).join("\n"),
              icon: "error",
              confirmButtonText: "OK"
            });
          }
        }

        previousAlertesRef.current = nouvellesAlertes;
        setAlertes(nouvellesAlertes);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Jouer un son d'alerte
  const jouerAlerte = () => {
    if (audioRef.current) {
      audioRef.current.play().catch(() => console.log("Son bloqué par le navigateur"));
    }
  };

  // Rafraîchir toutes les 5 secondes
  useEffect(() => {
    fetchAlertes();
    const interval = setInterval(fetchAlertes, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>⚠️ Alertes Critiques</h2>
      <audio ref={audioRef} src="/alert.mp3" preload="auto"></audio>

      {alertes.length === 0 ? (
        <p style={{ color: "green" }}>✅ Aucune alerte critique</p>
      ) : (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
          {alertes.map((alerte) => (
            <div
              key={alerte.ID_Erreur}
              style={{
                background: "#ff4d4d",
                color: "white",
                padding: "15px",
                borderRadius: "8px",
                width: "250px",
                boxShadow: "0 2px 5px rgba(0,0,0,0.2)"
              }}
            >
              <h4>🚨 {alerte.Code_Erreur}</h4>
              <p>{alerte.Description}</p>
              <p><strong>Gravité :</strong> {alerte.Gravite}</p>
              <p><strong>Date :</strong> {alerte.Date_Heure}</p>
              <p><strong>Système :</strong> {alerte.ID_Systeme}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
