import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";
import axios from "axios";
import { FaEdit, FaTrash } from "react-icons/fa";

const HOST = "localhost";
const API_SYSTEMS_URL = `http://${HOST}/systemctl/api/systeme`;
const API_RESSOURCES_URL = `http://${HOST}/systemctl/api/ressource`;

export default function RessourcePage() {
  const [ressources, setRessources] = useState([]);
  const [systemes, setSystemes] = useState([]);
  const [form, setForm] = useState({
    Type_Ressource: "",
    Capacite_Total: "",
    Unite_Mesure: "",
    ID_Systeme: ""
  });
  const [ID_Ressource, setID_Ressource] = useState(null);
  const [search, setSearch] = useState("");

  // Charger ressources
  const fetchRessources = async () => {
    try {
      const res = await axios.get(`${API_RESSOURCES_URL}/lister.php`);
      setRessources(res.data ?? []);
    } catch (err) {
      Swal.fire("Erreur", "Impossible de charger les ressources", "error");
    }
  };

  // Charger systèmes
  const fetchSystemes = async () => {
    try {
      const res = await axios.get(`${API_SYSTEMS_URL}/lister.php`);
      setSystemes(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      Swal.fire("Erreur", "Impossible de charger les systèmes", "error");
      setSystemes([]);
    }
  };

  useEffect(() => {
    fetchRessources();
    fetchSystemes();
  }, []);

  // Recherche temps réel
  useEffect(() => {
    if (search.trim() === "") {
      fetchRessources();
    } else {
      const filtrer = ressources.filter(item =>
        Object.values(item).some(val =>
          String(val).toLowerCase().includes(search.trim().toLowerCase())
        )
      );
      setRessources(filtrer);
    }
  }, [search]);

  // Soumettre
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.Type_Ressource || !form.Capacite_Total || !form.Unite_Mesure || !form.ID_Systeme) {
      Swal.fire("Erreur", "Tous les champs sont obligatoires", "warning");
      return;
    }

    try {
      if (ID_Ressource) {
        await axios.post(`${API_RESSOURCES_URL}/update.php`, { ID_Ressource, ...form });
        Swal.fire("Succès", "Ressource mise à jour", "success");
      } else {
        await axios.post(`${API_RESSOURCES_URL}/insert.php`, form);
        Swal.fire("Succès", "Ressource ajoutée", "success");
      }
      resetForm();
      fetchRessources();
    } catch {
      Swal.fire("Erreur", "Une erreur est survenue", "error");
    }
  };

  const handleEdit = (item) => {
    setForm({
      Type_Ressource: item.Type_Ressource,
      Capacite_Total: item.Capacite_Total,
      Unite_Mesure: item.Unite_Mesure,
      ID_Systeme: item.ID_Systeme
    });
    setID_Ressource(item.ID_Ressource);
  };

  const handleDelete = (id) => {
    Swal.fire({
      title: "Supprimer ?",
      text: "Action irréversible",
      icon: "warning",
      showCancelButton: true
    }).then(async (res) => {
      if (res.isConfirmed) {
        await axios.post(`${API_RESSOURCES_URL}/delete.php`, { id_ressource: id });
        fetchRessources();
        Swal.fire("Supprimé", "Ressource supprimée", "success");
      }
    });
  };

  const exportCSV = async () => {
    try {
      const res = await axios.get(`${API_RESSOURCES_URL}/lister.php`);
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
      link.download = "ressources.csv";
      link.click();

      Swal.fire("Succès", "Export terminé", "success");
    } catch (error) {
      Swal.fire("Erreur", "Impossible d’exporter", "error");
    }
  };

  const resetForm = () => {
    setForm({ Type_Ressource: "", Capacite_Total: "", Unite_Mesure: "", ID_Systeme: "" });
    setID_Ressource(null);
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Gestion des Ressources</h1>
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
          <input type="text" placeholder="Type de ressource"
            value={form.Type_Ressource}
            onChange={(e) => setForm({ ...form, Type_Ressource: e.target.value })}
            className="border p-2 rounded w-full"
            required
          />

          <input type="number" step="0.01" placeholder="Capacité totale"
            value={form.Capacite_Total}
            onChange={(e) => setForm({ ...form, Capacite_Total: e.target.value })}
            className="border p-2 rounded w-full"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <input type="text" placeholder="Unité de mesure"
            value={form.Unite_Mesure}
            onChange={(e) => setForm({ ...form, Unite_Mesure: e.target.value })}
            className="border p-2 rounded w-full"
            required
          />

          <select
            value={form.ID_Systeme}
            onChange={(e) => setForm({ ...form, ID_Systeme: e.target.value })}
            className="border p-2 w-full"
            required
          >
            <option value="">-- Système --</option>
            {systemes.map(sys => (
              <option key={sys.ID_Systeme} value={sys.ID_Systeme}>
                {sys.OS} - {sys.Nom}
              </option>
            ))}
          </select>
        </div>

        <div className="flex gap-2">
          <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
            {ID_Ressource ? "Mettre à jour" : "Ajouter"}
          </button>
          {ID_Ressource && (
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
              <th className="border px-4 py-2">Type</th>
              <th className="border px-4 py-2">Capacité totale</th>
              <th className="border px-4 py-2">Unité</th>
              <th className="border px-4 py-2">ID Système</th>
              <th className="border px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {ressources.map(item => (
              <tr key={item.ID_Ressource}>
                <td className="border px-4 py-2">{item.Type_Ressource}</td>
                <td className="border px-4 py-2">{item.Capacite_Total}</td>
                <td className="border px-4 py-2">{item.Unite_Mesure}</td>
                <td className="border px-4 py-2">{item.ID_Systeme}</td>
                <td className="border px-4 py-2 flex gap-2 justify-center">
                  <button onClick={() => handleEdit(item)} className="text-yellow-500 hover:text-yellow-600">
                    <FaEdit size={18} />
                  </button>
                  <button onClick={() => handleDelete(item.ID_Ressource)} className="text-red-500 hover:text-red-600">
                    <FaTrash size={18} />
                  </button>
                </td>
              </tr>
            ))}
            {ressources.length === 0 && (
              <tr>
                <td colSpan="5" className="py-4">Aucune ressource trouvée</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
