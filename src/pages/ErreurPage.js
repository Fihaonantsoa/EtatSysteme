import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";
import axios from "axios";
import { FaEdit, FaTrash } from "react-icons/fa";

const HOST = "localhost";
const API_SYSTEMS_URL = `http://${HOST}/systemctl/api/systeme`; // adapte ton URL

export default function ErreurPage() {
  const [erreurs, setErreurs] = useState([]);
    const [systemes, setSystemes] = useState([]); // Liste depuis API
  const [form, setForm] = useState({
    Code_Erreur: "",
    Description: "",
    Gravite: "",
    ID_Systeme: ""
  });
  const [ID_Erreur, setID_Erreur] = useState(null);
  const [search, setSearch] = useState("");

    // Lister les systèmes
  const fetchSystemes = async () => {
    try {
      const res = await axios.get(`${API_SYSTEMS_URL}/lister.php`);
      const data = Array.isArray(res.data) ? res.data : [];
      setSystemes(data);
    } catch (err) {
      console.error(err);
      Swal.fire("Erreur", "Impossible de récupérer les systèmes", "error");
      setSystemes([]);
    }
  };

  useEffect(() => {
    fetchErreurs();
    fetchSystemes();
  }, []);

  // Recherche temps réel
  useEffect(() => {
    if (search.trim() === "") {
      fetchErreurs();
    } else {
      const trier = erreurs.filter(item => 
        Object.values(item).some(val => 
          String(val).toLowerCase().includes(search.trim().toLowerCase())
        )
      )
      setErreurs(trier)
    }
  }, [search]);

  const fetchErreurs = async () => {
    try {
      const res = await axios.get(`http://${HOST}/systemctl/api/erreur/lister.php`);
      const data = res.data ?? [];
      setErreurs(data);
    } catch (err) {
      Swal.fire("Erreur", "Impossible de charger les erreurs", "error");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.Code_Erreur || !form.Description || !form.Gravite || !form.ID_Systeme) {
      Swal.fire("Erreur", "Tous les champs sont obligatoires", "warning");
      return;
    }
    try {
      if (ID_Erreur) {
        const res = await axios.post(`http://${HOST}/systemctl/api/erreur/update.php`, {ID_Erreur: ID_Erreur, ...form});
        console.log(res.data);
        
        Swal.fire("Succès", "Erreur mise à jour", "success");
      } else {
        await axios.post(`http://${HOST}/systemctl/api/erreur/insert.php`, form);
        Swal.fire("Succès", "Erreur ajoutée", "success");
      }
      resetForm();
      fetchErreurs();
    } catch {
      Swal.fire("Erreur", "Une erreur est survenue", "error");
    }
  };

  const handleEdit = (err) => {
    setForm({
      Code_Erreur: err.Code_Erreur,
      Description: err.Description,
      Gravite: err.Gravite,
      ID_Systeme: err.ID_Systeme
    });
    setID_Erreur(err.ID_Erreur);
  };

  const handleDelete = (id) => {
    Swal.fire({
      title: "Supprimer ?",
      text: "Action irréversible",
      icon: "warning",
      showCancelButton: true
    }).then(async (res) => {
      if (res.isConfirmed) {
        const res = await axios.post(`http://${HOST}/systemctl/api/erreur/delete.php`, {id_erreur: id});
        fetchErreurs();
        Swal.fire("Supprimé", res.data, "success");
      }
    });
  };

  const exportCSV = async () => {
    try {
      const res = await axios.get(`http://${HOST}/systemctl/api/erreur/lister.php`);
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
      link.download = "erreur.csv";
      link.click();

      Swal.fire("Succès", "Export terminé", "success");
    } catch (error) {
      Swal.fire("Erreur", "Impossible d’exporter", "error");
    }
  };

  const resetForm = () => {
    setForm({ Code_Erreur: "", Description: "", Gravite: "", ID_Systeme: "" });
    setID_Erreur(null);
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Gestion des Erreurs</h1>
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
          <input type="text" placeholder="Code erreur" value={form.Code_Erreur}
            onChange={(e) => setForm({ ...form, Code_Erreur: e.target.value })} className="border p-2 rounded w-full" />

          <input type="text" placeholder="Description" value={form.Description}
            onChange={(e) => setForm({ ...form, Description: e.target.value })} className="border p-2 rounded w-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <select value={form.Gravite} onChange={(e) => setForm({ ...form, Gravite: e.target.value })}
            className="border p-2 rounded w-full">
            <option value="">-- Gravité --</option>
            <option value="Critique">Critique</option>
            <option value="Haute">Haute</option>
            <option value="Moyenne">Moyenne</option>
            <option value="Basse">Basse</option>
          </select>

          <select
            value={form.ID_Systeme}
            onChange={(e) => setForm({ ...form, ID_Systeme: e.target.value })}
            className="border p-2 w-full"
            required
          >
            <option value="" className="text-sm text-gray-500">-- Système --</option>
            {systemes.map((sys) => (
              <option key={sys.ID_Systeme} value={sys.ID_Systeme}>
                {sys.OS} - {sys.ID_Systeme}
              </option>
            ))}
          </select>
        </div>
        <div className="flex gap-2 col-span-2">
          <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
            {ID_Erreur ? "Mettre à jour" : "Ajouter"}
          </button>
          {ID_Erreur && (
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
              <th className="border px-4 py-2">Code</th>
              <th className="border px-4 py-2">Description</th>
              <th className="border px-4 py-2">Gravité</th>
              <th className="border px-4 py-2">ID Système</th>
              <th className="border px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {erreurs.map((err) => (
              <tr key={err.ID_Erreur}>
                <td className="border px-4 py-2">{err.Code_Erreur}</td>
                <td className="border px-4 py-2 text-start">{err.Description}</td>
                <td className="border px-4 py-2">{err.Gravite}</td>
                <td className="border px-4 py-2">{err.ID_Systeme}</td>
                <td className="border px-4 py-2 flex gap-2 items-center justify-center">
                  <button onClick={() => handleEdit(err)} className="text-yellow-500 hover:text-yellow-600 my-1">
                    <FaEdit size={18}/>
                  </button>
                  <button onClick={() => handleDelete(err.ID_Erreur)} className="text-red-500 hover:text-red-600 my-1">
                    <FaTrash size={18}/>
                  </button>
                </td>
              </tr>
            ))}
            {erreurs.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center py-4">Aucune erreur trouvée</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

