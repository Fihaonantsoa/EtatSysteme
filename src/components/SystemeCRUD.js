// src/components/SystemeCRUD.js
import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";
import axios from "axios";
import { FaEdit, FaTrash } from "react-icons/fa";

const HOST = "localhost"
const API_URL = `http://${HOST}/systemctl/api/systeme`; // adapte ton URL

const SystemeCRUD = () => {
  const [systemes, setSystemes] = useState([]);
  const [form, setForm] = useState({ nom: "", adresse_ip: "", os: "", localisation: "" });
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState("Nom");
  const [hasChanged, setHasChanged] = useState(false);

  // Lister tous les systèmes
  const fetchSystemes = async () => {
    try {
      const res = await axios.get(`${API_URL}/lister.php`);
      setSystemes(res.data);
    } catch (err) {
      console.error(err);
      Swal.fire("Erreur", "Impossible de récupérer les systèmes", "error");
    }
  };

  useEffect(() => {
    fetchSystemes();
  }, []);

  // Créer ou mettre à jour
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await axios.post(`${API_URL}/update.php`, { id_systeme: editId, ...form });
        Swal.fire("Succès", "Système mis à jour", "success");
      } else {
        await axios.post(`${API_URL}/insert.php`, form);
        Swal.fire("Succès", "Système ajouté", "success");
      }
      setForm({ nom: "", adresse_ip: "", os: "", localisation: "" });
      setEditId(null);
      fetchSystemes();
    } catch (err) {
      console.error(err);
      Swal.fire("Erreur", "Impossible de sauvegarder le système", "error");
    }
  };

  // Supprimer
  const handleDelete = (id) => {
    Swal.fire({
      title: "Confirmer la suppression",
      text: "Voulez-vous vraiment supprimer ce système ?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Oui, supprimer",
      cancelButtonText: "Annuler",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axios.post(`${API_URL}/delete.php`, { id_systeme: id });
          Swal.fire("Supprimé!", "Le système a été supprimé.", "success");
          fetchSystemes();
        } catch (err) {
          console.error(err);
          Swal.fire("Erreur", "Impossible de supprimer le système", "error");
        }
      }
    });
  };

  // Editer un système
  const handleEdit = (s) => {
    setEditId(s.ID_Systeme);
    setHasChanged(true);
    setForm({
      nom: s.Nom,
      adresse_ip: s.Adresse_IP,
      os: s.OS,
      localisation: s.Localisation,
    });
  }; 

  const resetForm = () => {
    setForm({ nom: "", adresse_ip: "", os: "", localisation: "" });
    setEditId(null);
    setHasChanged(false);
  };

  // Gestion du changement d'un champ
  const handleChange = (field, value) => {
    setForm({ ...form, [field]: value });
    if (!hasChanged) setHasChanged(true); // Montre le bouton Annuler dès la première saisie
  };

  // Filtrer et trier
  const filtered = systemes
    .filter((s) =>
      s.Nom.toLowerCase().includes(search.toLowerCase()) ||
      s.Adresse_IP.includes(search) ||
      s.OS.toLowerCase().includes(search.toLowerCase()) ||
      s.Localisation.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (!a[sortField] || !b[sortField]) return 0;
      return a[sortField].toString().localeCompare(b[sortField].toString());
    });

  return (
    <div className="p-6 pt-8 max-w-6xl m-auto">
      <h1 className="text-2xl font-bold mb-4 pr-3">Gestion des Systèmes</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 pb-10">
        <div className="pr-3"> 
          {/* Formulaire */}
          <form onSubmit={handleSubmit} className="mb-6 space-y-4 lg:pr-10">
            <input
              type="text"
              placeholder="Nom"
              value={form.nom}
              onChange={(e) => handleChange("nom", e.target.value)}
              className="border p-2 w-full rounded"
              required
            />
            <input
              type="text"
              placeholder="Adresse IP"
              value={form.adresse_ip}
              onChange={(e) => handleChange("adresse_ip", e.target.value)}
              className="border p-2 w-full rounded"
              required
            />
            <input
              type="text"
              placeholder="OS"
              value={form.os}
              onChange={(e) => handleChange("os", e.target.value)}
              className="border p-2 w-full rounded"
              required
            />
            <input
              type="text"
              placeholder="Localisation"
              value={form.localisation}
              onChange={(e) => handleChange("localisation", e.target.value)}
              className="border p-2 w-full rounded"
              required
            />

            <div className="flex gap-2">
              <button
                type="submit"
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
              >
                {editId ? "Mettre à jour" : "Ajouter"}
              </button>

              {hasChanged && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="bg-green-400 text-white px-4 py-2 rounded hover:bg-green-500"
                >
                  Annuler
                </button>
              )}
            </div>
        </form>
        </div>
        <div className="px-4 flex justify-center items-center">
          <img src="/systeme-info.webp" alt="erreur de chargement ..." className="w-full rounded-lg"/>
        </div>
      </div>
      
      {/* Barre de recherche et tri */}
      <div className="flex flex-col sm:flex-row items-center mb-4 gap-2">
        <input
          type="text"
          placeholder="Rechercher..."
          className="border p-2 rounded w-full sm:w-1/2"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="border p-2 rounded w-full sm:w-1/4"
          value={sortField}
          onChange={(e) => setSortField(e.target.value)}
        >
          <option value="Nom">Nom</option>
          <option value="Adresse_IP">IP</option>
          <option value="OS">OS</option>
          <option value="Localisation">Localisation</option>
        </select>
      </div>

      {/* Cartes système */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 bg-white/50 p-3 rounded-lg shadow">
        {filtered.length > 0 ? (
          filtered.map((s) => (
            <div
              key={s.ID_Systeme}
              className="bg-white shadow-lg rounded-lg p-4 hover:shadow-2xl transition-shadow"
            >
              <h3 className="font-bold text-lg mb-2">{s.OS}</h3>
              <p><span className="font-semibold">IP:</span> {s.Adresse_IP}</p>
              <p><span className="font-semibold">Device:</span> {s.Nom}</p>
              <p><span className="font-semibold">Localisation:</span> {s.Localisation}</p>
              
              <div className="flex justify-end space-x-3 mt-3">
                <button
                  onClick={() => handleEdit(s)}
                  className="text-yellow-500 hover:text-yellow-600"
                  title="Modifier"
                >
                  <FaEdit size={18} />
                </button>
                <button
                  onClick={() => handleDelete(s.ID_Systeme)}
                  className="text-red-500 hover:text-red-600"
                  title="Supprimer"
                >
                  <FaTrash size={18} />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center text-gray-500">
            Aucun système trouvé.
          </div>
        )}
      </div>
    </div>
  );
};

export default SystemeCRUD;
