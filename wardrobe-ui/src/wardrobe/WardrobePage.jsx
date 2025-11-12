import React, { useEffect, useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { api } from "../api/client";
import ItemCard from "./ItemCard";
import EditItemModal from "./EditItemModal";
import { Link } from "react-router-dom";

export default function WardrobePage() {
  const { token } = useAuth();
  const [items, setItems] = useState([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [editItem, setEditItem] = useState(null);

  async function load() {
    setBusy(true);
    setError("");
    try {
      const data = await api("/api/items", { token });
      setItems(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function onDelete(id) {
    if (!confirm("Delete this item?")) return;
    try {
      await api(`/api/items/${id}`, { method: "DELETE", token });
      setItems(items.filter(i => i.id !== id));
    } catch (e) {
      alert(e.message);
    }
  }

  async function onSaveEdit(fields) {
    try {
      const updated = await api(`/api/items/${editItem.id}`, {
        method: "PATCH",
        token,
        json: fields
      });
      setItems(items.map(i => (i.id === updated.id ? updated : i)));
      setEditItem(null);
    } catch (e) {
      alert(e.message);
    }
  }

  return (
    <div>
      <div className="row" style={{justifyContent:"space-between", marginBottom: "0.75rem"}}>
        <h2>My Wardrobe</h2>
        <Link className="btn primary" to="/wardrobe/add">+ Add Item</Link>
      </div>

      <div className="card">
        <h3>Items</h3>
        {busy && <div className="muted">Loading...</div>}
        {error && <div className="error">{error}</div>}
        {!busy && items.length === 0 && (
          <div className="muted">
            No items yet. Click <b>“Add Item”</b> to upload your first piece.
          </div>
        )}
        <div className="gallery">
          {items.map((it) => (
            <ItemCard
              key={it.id}
              item={it}
              onEdit={() => setEditItem(it)}
              onDelete={() => onDelete(it.id)}
            />
          ))}
        </div>
      </div>

      {editItem && (
        <EditItemModal
          item={editItem}
          onClose={() => setEditItem(null)}
          onSave={onSaveEdit}
        />
      )}
    </div>
  );
}