import React, { useEffect, useState } from "react";
import { GoLog } from "react-icons/go";
import axios from "axios";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { dt } from "framer-motion/client";
import { FaEdit, FaTrash } from "react-icons/fa";

const HOST = "localhost";

const MySwal = withReactContent(Swal);
const API_SYSTEMS_URL = `http://${HOST}/systemctl/api/systeme`; // adapte ton URL
  
export default function LogsCRUD() {
  const [logs, setLogs] = useState([]);
  const [systemes, setSystemes] = useState([]); // Liste depuis API
  const [form, setForm] = useState({
    type_log: "",
    message: "",
    source: "",
    id_systeme: "",
  });
  const [editingId, setEditingId] = useState(null);
    const [search, setSearch] = useState("");

  const sourcex = ['INFO', 'WARN', 'ERROR', 'DEBUG', 'CRITICAL'];

  // Récupérer tous les logs
  const fetchLogs = async () => {
    try {
      const res = await fetch(`http://${HOST}/systemctl/api/log/lister.php`);
      const data = await res.json();
      if (data.status === "success") setLogs(data.data);
    } catch (err) {
      console.error("Impossible de récupérer les logs :", err);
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
    fetchLogs();
    fetchSystemes();
  }, []);

    // Recherche temps réel
    useEffect(() => {
      if (search.trim() === "") {
        fetchLogs();
      } else {
        const filtrer = logs.filter(item => 
          Object.values(item).some(val => 
            String(val).toLowerCase().includes(search.trim().toLowerCase())
          )
        )
        setLogs(filtrer)
      }
    }, [search]
  );
  
  // Gestion du formulaire
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Ajouter ou modifier un log
  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = editingId
      ? `http://${HOST}/systemctl/api/log/update.php`
      : `http://${HOST}/systemctl/api/log/insert.php`;
    console.log(url);
    
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({id_log: editingId ,...form}),
      });
      const data = await res.json();
      console.log(data);
      
      MySwal.fire("Succès", data.message, "success");
      setForm({ type_log: "", message: "", source: "", id_systeme: "" });
      setEditingId(null);
      fetchLogs();
      
    } catch (err) {
      console.error(err);
    }
  };

  // Modifier un log
  const handleEdit = (log) => {
    setForm({
      type_log: log.Type_Log,
      message: log.Message,
      source: log.Source,
      id_systeme: log.ID_Systeme,
    });
    setEditingId(log.ID_Log);
  };

  const handelCancel = () => {
    setForm({ type_log: "", message: "", source: "", id_systeme: "" });
    setEditingId(null);
  }

  // Supprimer un log
  const handleDelete = async (id) => {
    const result = await MySwal.fire({
      title: "Êtes-vous sûr ?",
      text: "Ce log sera définitivement supprimé !",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Oui, supprimer",
      cancelButtonText: "Annuler",
    });

    if (result.isConfirmed) {
      try {
        const res = await fetch(`http://${HOST}/systemctl/api/log/delete.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({id_log: id}),
        });
        const data = await res.json();
        console.log(data);
        
        if (data.status === "success") {
          MySwal.fire("Supprimé !", data.message, "success");
          fetchLogs();
        } else {
          MySwal.fire("Erreur", data.message, "error");
        }
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div className="p-6 mx-auto max-w-6xl">
      <h2 className="text-2xl font-bold items-center flex mb-4"><GoLog size={18} className="mr-5"/> Gestion des Logs</h2>

      {/* Barre de recherche */}
      <input
        type="text"
        placeholder="Rechercher..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-2 rounded w-full mb-4"
      />

      {/* Formulaire */}
      <form onSubmit={handleSubmit} className="mb-6 grid grid-cols-1 lg:grid-cols-4 gap-4">
        <select
          value={form.type_log}
          onChange={(e) => setForm({ ...form, type_log: e.target.value })}
          className="p-2 border rounded"
          required
        >
          <option value="" className="text-sm text-gray-500">-- Types --</option>
          {sourcex.map(n => (
            <option key={n} value={n}>{n}</option>
          ))}
        </select>
        <input
          type="text"
          name="message"
          placeholder="Message"
          value={form.message}
          onChange={handleChange}
          className="p-2 border rounded"
          required
        />
        <input
          type="text"
          name="source"
          placeholder="Source"
          value={form.source}
          onChange={handleChange}
          className="p-2 border rounded"
          required
        />
        {/* ID Système depuis API */}
        <select
          value={form.id_systeme}
          onChange={(e) => setForm({ ...form, id_systeme: e.target.value })}
          className="border p-2 rounded"
          required
        >
          <option value="" className="text-sm text-gray-500">-- Système --</option>
          {systemes.map((sys) => (
            <option key={sys.ID_Systeme} value={sys.ID_Systeme}>
              {sys.Nom_Systeme || `Système ${sys.ID_Systeme}`}
            </option>
          ))}
        </select>
        <button
          type="submit"
          className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition"
        >
          {editingId ? "Modifier" : "Ajouter"}
        </button>
        {editingId && 
          <button
            type="button"
            onClick={handelCancel}
            className="bg-gray-600 text-white p-2 rounded hover:bg-gray-700 transition"
          >
            Annuler
          </button>
        }
      </form>

      {/* Liste des logs */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white text-center border">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-2 border max-w-10">ID</th>
              <th className="p-2 border max-w-10">Type</th>
              <th className="p-2 border">Message</th>
              <th className="p-2 border max-w-10">Source</th>
              <th className="py-2 border max-w-10">ID Système</th>
              <th className="p-2 border max-w-10">Actions</th>
            </tr>
          </thead>
          <tbody>
            {logs.map(log => (
              <tr key={log.ID_Log} className="hover:bg-gray-100">
                <td className="p-2 border">{log.ID_Log}</td>
                <td className="p-2 border max-w-10">{log.Type_Log}</td>
                <td className="p-2 border text-left">{log.Message}</td>
                <td className="p-2 border max-w-10">{log.Source}</td>
                <td className="p-2 border">{log.ID_Systeme}</td>
                <td className="py-2 border space-x-2 max-w-10">
                  <button
                    onClick={() => handleEdit(log)}
                    className="text-yellow-500 hover:text-yellow-600 my-1"
                  >
                    <FaEdit size={18}/>
                  </button>
                  <button
                    onClick={() => handleDelete(log.ID_Log)}
                    className="text-red-500 hover:text-red-600 my-1"
                  >
                    <FaTrash size={18}/>
                  </button>
                </td>
              </tr>
            ))}
            {logs.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center p-4">Aucun log</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
