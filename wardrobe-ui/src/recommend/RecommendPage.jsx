import React, { useEffect, useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { api } from "../api/client";
import OutfitCard from "./OutfitCard";
import { Link } from "react-router-dom";

export default function RecommendPage() {
  const { token } = useAuth();
  const [outfits, setOutfits] = useState([]);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  async function fetchSuggestions() {
    setBusy(true); setErr("");
    try {
      const seed = Date.now();
    const data = await api(`/api/recommend/from-wardrobe?seed=${seed}`, { token });
      setOutfits(data?.outfits || []);
    } catch (e) {
      setErr(e.message);
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => { fetchSuggestions(); }, []);

  return (
    <div>
      <div className="row" style={{ justifyContent: "space-between", marginBottom: "0.75rem" }}>
        <h2>Outfit Suggestions</h2>
        <div className="row" style={{ gap: ".5rem" }}>
          <Link className="btn light" to="/wardrobe">← Back to Wardrobe</Link>
          <button className="btn primary" onClick={fetchSuggestions} disabled={busy}>
            {busy ? "Generating..." : "Regenerate"}
          </button>
        </div>
      </div>

      {err && <div className="error">{err}</div>}

      {!busy && outfits.length === 0 && !err && (
        <div className="card">
          <div className="muted">
            No outfits yet. Add at least one <b>top</b>, one <b>bottom</b>, and ideally <b>shoes</b>, then click <b>Regenerate</b>.
          </div>
          <div className="row mt8">
            <Link className="btn primary" to="/wardrobe/add">+ Add Item</Link>
          </div>
        </div>
      )}

        <div className="outfits-list">
            {outfits.map((o, idx) => (
                <OutfitCard key={idx} outfit={o} />
            ))}
        </div>
    </div>
  );
}