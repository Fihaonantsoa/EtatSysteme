import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

const MySwal = withReactContent(Swal);

export default function ErreursCRUD() {
  const [erreurs, setErreurs] = useState([]);
  const [form, setForm] = useState({
    code_erreur: "",
    description: "",
    gravite: "Moyenne",
    id_systeme: "",
  });
  const [editingId, setEditingId] = useState(null);

  const gravites = ["Critique", "Haute", "Moyenne", "Basse"];

  // Récupérer toutes les erreurs
  const fetchErreurs = async () => {
    try {
      const res = await fetch("http://localhost/systemctl/api/erreur/lister.php");
      const data = await res.json();
      if (data.status === "success") setErreurs(data.data);
    } catch (err) {
      console.error("Impossible de récupérer les erreurs :", err);
    }
  };

  useEffect(() => {
    fetchErreurs();
  }, []);

  // Gestion du formulaire
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Ajouter ou modifier une erreur
  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = editingId
      ? `http://localhost/systemctl/api/erreur/update.php?q=${editingId}`
      : "http://localhost/systemctl/api/erreur/insert.php";

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (data.status === "success") {
        MySwal.fire("Succès", data.message, "success");
        setForm({ code_erreur: "", description: "", gravite: "Moyenne", id_systeme: "" });
        setEditingId(null);
        fetchErreurs();
      } else {
        MySwal.fire("Erreur", data.message, "error");
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Modifier une erreur
  const handleEdit = (err) => {
    setForm({
      code_erreur: err.Code_Erreur,
      description: err.Description,
      gravite: err.Gravite,
      id_systeme: err.ID_Systeme,
    });
    setEditingId(err.ID_Erreur);
  };

  // Supprimer une erreur
  const handleDelete = async (id) => {
    const result = await MySwal.fire({
      title: "Êtes-vous sûr ?",
      text: "Cette erreur sera définitivement supprimée !",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Oui, supprimer",
      cancelButtonText: "Annuler",
    });

    if (result.isConfirmed) {
      try {
        const res = await fetch(`http://localhost/systemctl/api/erreur/delete.php?id=${id}`, {
          method: "DELETE",
        });
        const data = await res.json();
        if (data.status === "success") {
          MySwal.fire("Supprimé !", data.message, "success");
          fetchErreurs();
        } else {
          MySwal.fire("Erreur", data.message, "error");
        }
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">⚙️ Gestion des Erreurs</h2>

      {/* Formulaire */}
      <form onSubmit={handleSubmit} className="mb-6 grid grid-cols-1 md:grid-cols-4 gap-4">
        <input
          type="text"
          name="code_erreur"
          placeholder="Code Erreur"
          value={form.code_erreur}
          onChange={handleChange}
          className="p-2 border rounded"
          required
        />
        <input
          type="text"
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          className="p-2 border rounded"
          required
        />
        <select
          name="gravite"
          value={form.gravite}
          onChange={handleChange}
          className="p-2 border rounded"
        >
          {gravites.map(g => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>
        <input
          type="number"
          name="id_systeme"
          placeholder="ID Système"
          value={form.id_systeme}
          onChange={handleChange}
          className="p-2 border rounded"
          required
        />
        <button
          type="submit"
          className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition"
        >
          {editingId ? "Modifier" : "Ajouter"}
        </button>
      </form>

      {/* Liste des erreurs */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border">
          <thead>
            <tr className="bg-gray-200 text-left">
              <th className="p-2 border">ID</th>
              <th className="p-2 border">Code</th>
              <th className="p-2 border">Description</th>
              <th className="p-2 border">Gravité</th>
              <th className="p-2 border">ID Système</th>
              <th className="p-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {erreurs.map(err => (
              <tr key={err.ID_Erreur} className="hover:bg-gray-100">
                <td className="p-2 border">{err.ID_Erreur}</td>
                <td className="p-2 border">{err.Code_Erreur}</td>
                <td className="p-2 border">{err.Description}</td>
                <td className="p-2 border">{err.Gravite}</td>
                <td className="p-2 border">{err.ID_Systeme}</td>
                <td className="p-2 border space-x-2">
                  <button
                    onClick={() => handleEdit(err)}
                    className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600 transition"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(err.ID_Erreur)}
                    className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700 transition"
                  >
                    Supprimer
                  </button>
                </td>
              </tr>
            ))}
            {erreurs.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center p-4">Aucune erreur</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
