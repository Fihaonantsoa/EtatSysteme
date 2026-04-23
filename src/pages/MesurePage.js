import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";
import axios from "axios";
import { FaEdit, FaTrash } from "react-icons/fa";

const HOST = "localhost";
const API_MESURES_URL = `http://${HOST}/systemctl/api/mesure`;
const API_RESSOURCES_URL = `http://${HOST}/systemctl/api/ressource`;

export default function MesurePage() {
  const [mesures, setMesures] = useState([]);
  const [ressources, setRessources] = useState([]);
  const [form, setForm] = useState({
    Valeur: "",
    ID_Ressource: ""
  });
  const [ID_Mesure, setID_Mesure] = useState(null);
  const [search, setSearch] = useState("");

  // Charger mesures
  const fetchMesures = async () => {
    try {
      const res = await axios.get(`${API_MESURES_URL}/lister.php`);
      setMesures(res.data ?? []);
    } catch (err) {
      Swal.fire("Erreur", "Impossible de charger les mesures", "error");
    }
  };

  // Charger ressources
  const fetchRessources = async () => {
    try {
      const res = await axios.get(`${API_RESSOURCES_URL}/lister.php`);
      setRessources(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      Swal.fire("Erreur", "Impossible de charger les ressources", "error");
      setRessources([]);
    }
  };

  useEffect(() => {
    fetchMesures();
    fetchRessources();
  }, []);

  // Recherche temps réel
  useEffect(() => {
    if (search.trim() === "") {
      fetchMesures();
    } else {
      const filtrer = mesures.filter(item =>
        Object.values(item).some(val =>
          String(val).toLowerCase().includes(search.trim().toLowerCase())
        )
      );
      setMesures(filtrer);
    }
  }, [search]);

  // Soumettre
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.Valeur || !form.ID_Ressource) {
      Swal.fire("Erreur", "Tous les champs sont obligatoires", "warning");
      return;
    }

    try {
      if (ID_Mesure) {
        await axios.post(`${API_MESURES_URL}/update.php`, { ID_Mesure, ...form });
        Swal.fire("Succès", "Mesure mise à jour", "success");
      } else {
        await axios.post(`${API_MESURES_URL}/insert.php`, form);
        Swal.fire("Succès", "Mesure ajoutée", "success");
      }
      resetForm();
      fetchMesures();
    } catch {
      Swal.fire("Erreur", "Une erreur est survenue", "error");
    }
  };

  const handleEdit = (item) => {
    setForm({
      Valeur: item.Valeur,
      ID_Ressource: item.ID_Ressource
    });
    setID_Mesure(item.ID_Mesure);
  };

  const handleDelete = (id) => {
    Swal.fire({
      title: "Supprimer ?",
      text: "Action irréversible",
      icon: "warning",
      showCancelButton: true
    }).then(async (res) => {
      if (res.isConfirmed) {
        await axios.post(`${API_MESURES_URL}/delete.php`, { id_mesure: id });
        fetchMesures();
        Swal.fire("Supprimé", "Mesure supprimée", "success");
      }
    });
  };

  const exportCSV = async () => {
    try {
      const res = await axios.get(`${API_MESURES_URL}/lister.php`);
      const data = res.data ?? [];

      if (data.length === 0) {
        Swal.fire("Info", "Aucune donnée à exporter", "info");
        return;
      }

      const headers = Object.keys(data[0]).join(";") + "\n";
      const rows = data.map(obj => Object.values(obj).map(v => `"${v}"`).join(";")).join("\n");
      const csvContent = headers + rows;

      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "mesures.csv";
      link.click();

      Swal.fire("Succès", "Export terminé", "success");
    } catch (error) {
      Swal.fire("Erreur", "Impossible d’exporter", "error");
    }
  };

  const resetForm = () => {
    setForm({ Valeur: "", ID_Ressource: "" });
    setID_Mesure(null);
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Gestion des Mesures</h1>
        <button onClick={exportCSV} className="bg-green-500 px-4 py-2 text-white rounded">
          Exporter
        </button>
      </div>

      {/* Barre de recherche */}
      <input
        type="text"
        placeholder="Rechercher..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-2 rounded w-full mb-4"
      />

      {/* Formulaire */}
      <form onSubmit={handleSubmit} className="mb-6 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <input type="number" step="0.01" placeholder="Valeur"
            value={form.Valeur}
            onChange={(e) => setForm({ ...form, Valeur: e.target.value })}
            className="border p-2 rounded w-full"
          />

          <select
            value={form.ID_Ressource}
            onChange={(e) => setForm({ ...form, ID_Ressource: e.target.value })}
            className="border p-2 w-full"
          >
            <option value="">-- Ressource --</option>
            {ressources.map(res => (
              <option key={res.ID_Ressource} value={res.ID_Ressource}>
                {res.Type_Ressource} - {res.ID_Ressource}
              </option>
            ))}
          </select>
        </div>

        <div className="flex gap-2">
          <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
            {ID_Mesure ? "Mettre à jour" : "Ajouter"}
          </button>
          {ID_Mesure && (
            <button type="button" onClick={resetForm} className="bg-gray-400 px-4 py-2 rounded">
              Annuler
            </button>
          )}
        </div>
      </form>

      {/* Tableau */}
      <div className="overflow-x-auto">
        <table className="min-w-full border text-center">
          <thead className="bg-gray-200">
            <tr>
              <th className="border px-4 py-2">Date/Heure</th>
              <th className="border px-4 py-2">Valeur</th>
              <th className="border px-4 py-2">ID Ressource</th>
              <th className="border px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {mesures.map(item => (
              <tr key={item.ID_Mesure}>
                <td className="border px-4 py-2">{item.Date_Heure}</td>
                <td className="border px-4 py-2">{item.Valeur}</td>
                <td className="border px-4 py-2">{item.ID_Ressource}</td>
                <td className="border px-4 py-2 flex gap-2 justify-center">
                  <button onClick={() => handleEdit(item)} className="text-yellow-500 hover:text-yellow-600">
                    <FaEdit size={18} />
                  </button>
                  <button onClick={() => handleDelete(item.ID_Mesure)} className="text-red-500 hover:text-red-600">
                    <FaTrash size={18} />
                  </button>
                </td>
              </tr>
            ))}
            {mesures.length === 0 && (
              <tr>
                <td colSpan="4" className="py-4">Aucune mesure trouvée</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
