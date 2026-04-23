// src/components/Alertes.js
import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";
import axios from "axios";
import { FaEdit, FaTrash } from "react-icons/fa";

const HOST = "localhost";

const API_URL = `http://${HOST}/systemctl/api/alerte`;
const API_SYSTEMS_URL = `http://${HOST}/systemctl/api/systeme`; // adapte ton URL

// Valeurs fixes
const VALID_TYPES = ["Température", "Mémoire", "CPU", "Stockage", "Réseau", "Sécurité"];
const VALID_GRAVITY = ["Haute", "Moyenne", "Basse"];
const VALID_STATES = ["Active", "Résolue"];

const AlerteCRUD = () => {
  const [alertes, setAlertes] = useState([]);
  const [systemes, setSystemes] = useState([]); // Liste depuis API
  const [form, setForm] = useState({
    Type_Alerte: "",
    Gravite: "",
    Etat: "",
    ID_Systeme: ""
  });
  const [editId, setEditId] = useState(null);

  // Lister les alertes
  const fetchAlertes = async () => {
    try {
      const res = await axios.get(`${API_URL}/lister.php`);
      setAlertes(res.data.data);
    } catch (err) {
      console.error(err);
      Swal.fire("Erreur", "Impossible de récupérer les alertes", "error");
      setAlertes([]);
    }
  };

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
    fetchAlertes();
    fetchSystemes();
  }, []);

  // Créer ou mettre à jour
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        const res = await axios.post(`${API_URL}/update.php`, { ID_Alerte: editId, ...form });
        console.log(res.data);
        
        Swal.fire("Succès", "Alerte mise à jour", "success");
      } else {
        try {
          const response = await axios.post(`${API_URL}/insert.php`, form);
          console.log(response.data);
          Swal.fire("Succès", "Alerte ajoutée", "success");
        } catch (error) {
          console.error("Erreur lors de l'insertion :", error);
        }
      }
      setForm({ Type_Alerte: "", Gravite: "", Etat: "", ID_Systeme: "" });
      setEditId(null);
      fetchAlertes();
    } catch (err) {
      console.error(err);
      Swal.fire("Erreur", "Impossible de sauvegarder l'alerte", "error");
    }
  };

  // Supprimer
  const handleDelete = (id) => {
    Swal.fire({
      title: "Confirmer la suppression",
      text: "Voulez-vous vraiment supprimer cette alerte ?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Oui, supprimer",
      cancelButtonText: "Annuler",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const res = await axios.post(`${API_URL}/delete.php`, { id_alerte: id });
          console.log(res.data);
          
          Swal.fire("Supprimé!", "L'alerte a été supprimée.", "success");
          fetchAlertes();
        } catch (err) {
          console.error(err);
          Swal.fire("Erreur", "Impossible de supprimer l'alerte", "error");
        }
      }
    });
  };

  const handelCancel = () => {
    setEditId(null);
    setForm({ Type_Alerte: "", Gravite: "", Etat: "", ID_Systeme: "" });
  }
  // Editer
  const handleEdit = (a) => {
    setEditId(a.ID_Alerte);
    setForm({
      Type_Alerte: a.Type_Alerte,
      Gravite: a.Gravite,
      Etat: a.Etat,
      ID_Systeme: a.ID_Systeme
    });
  };

  return (
    <div className="p-6 mx-auto max-w-6xl">
      <h1 className="text-2xl font-bold mb-4">Gestion des Alertes</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
        <div className="mx-auto md:mr-5">
          <form onSubmit={handleSubmit} className="mb-6 space-y-4">        
            {/* Type d'alerte */}
            <select
              value={form.Type_Alerte}
              onChange={(e) => setForm({ ...form, Type_Alerte: e.target.value })}
              className="border p-2 w-full"
              required
            >
              <option value="" className="text-sm text-gray-500">-- Sélectionner un type --</option>
              {VALID_TYPES.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>

            {/* Gravité */}
            <select
              value={form.Gravite}
              onChange={(e) => setForm({ ...form, Gravite: e.target.value })}
              className="border p-2 w-full"
              required
            >
              <option value="" className="text-sm text-gray-500">-- Sélectionner une gravité --</option>
              {VALID_GRAVITY.map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>

            {/* État */}
            <select
              value={form.Etat}
              onChange={(e) => setForm({ ...form, Etat: e.target.value })}
              className="border p-2 w-full"
              required
            >
              <option value="" className="text-sm text-gray-500">-- Sélectionner un état --</option>
              {VALID_STATES.map((etat) => (
                <option key={etat} value={etat}>{etat}</option>
              ))}
            </select>

            {/* ID Système depuis API */}
            <select
              value={form.ID_Systeme}
              onChange={(e) => setForm({ ...form, ID_Systeme: e.target.value })}
              className="border p-2 w-full"
              required
            >
              <option value="" className="text-sm text-gray-500">-- Sélectionner un système --</option>
              {systemes.map((sys) => (
                <option key={sys.ID_Systeme} value={sys.ID_Systeme}>
                  {sys.Nom_Systeme || `Système ${sys.ID_Systeme}`}
                </option>
              ))}
            </select>

            <button
              type="submit"
              className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
            >
              {editId ? "Mettre à jour" : "Ajouter"}
            </button>
            {editId && 
              <button
                onClick={handelCancel}
                type="button"
                className="bg-green-500 ml-3 text-white px-4 py-2 rounded hover:bg-green-600"
              >
                Annuler
              </button>
            }
          </form>
        </div>
        <div className="d-flex justify-center items-center rounded-lg">
            <img src="/alerte.webp" alt="erreur de chargement ..." className="w-full rounded-lg" />
        </div>
      </div>
      
      {/* Liste des alertes */}
      <div className="overflow-x-auto">
          <table className="max-w-full w-full text-center border-collapse">
            <thead>
              <tr className="bg-gray-200">
                <th className="border px-2 py-1">ID</th>
                <th className="border px-2 py-1">Type</th>
                <th className="border px-2 py-1">Gravité</th>
                <th className="border px-2 py-1">État</th>
                <th className="border px-2 py-1">ID Système</th>
                <th className="border px-2 py-1">Actions</th>
              </tr>
            </thead>
            <tbody>
              {alertes.map((a) => (
                <tr key={a.ID_Alerte}>
                  <td className="border px-2 py-1">{a.ID_Alerte}</td>
                  <td className="border px-2 py-1">{a.Type_Alerte}</td>
                  <td className="border px-2 py-1">{a.Gravite}</td>
                  <td className="border px-2 py-1">{a.Etat}</td>
                  <td className="border px-2 py-1">{a.ID_Systeme}</td>
                  <td className="border px-2 py-1 space-x-2">
                    <button
                      className="text-yellow-500 hover:text-yellow-600"
                      onClick={() => handleEdit(a)}
                    >
                      <FaEdit size={18}/>
                    </button>
                    <button
                      className="text-red-500 hover:text-red-600"
                      onClick={() => handleDelete(a.ID_Alerte)}
                    >
                      <FaTrash size={18} />
                    </button>
                  </td>
                </tr>
              ))}
              {alertes.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center p-2">
                    Aucune alerte trouvée.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
       </div>
    </div>
  );
};

export default AlerteCRUD;