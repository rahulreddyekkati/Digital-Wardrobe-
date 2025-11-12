import React, { useRef, useState } from "react";
import { api } from "../api/client";

const SLOTS = ["top","bottom","shoes","outerwear","accessory"];
const STYLES = ["casual","smart_casual","formal","sport"];

export default function UploadItem({ token, onSaved }) {
  const [title, setTitle] = useState("");
  const [slot, setSlot] = useState("top");
  const [subcategory, setSubcategory] = useState("");
  const [style, setStyle] = useState("casual");
  const [mainColor, setMainColor] = useState("");
  const [file, setFile] = useState(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const fileRef = useRef();

  async function onSubmit(e) {
    e.preventDefault();
    if (!file) { setErr("Image is required"); return; }
    setErr("");
    setBusy(true);

    const form = new FormData();
    form.append("image", file);
    if (title) form.append("title", title);
    form.append("slot", slot);
    if (subcategory) form.append("subcategory", subcategory);
    form.append("style", style);
    if (mainColor) form.append("mainColor", mainColor);

    try {
      await api("/api/items", { method: "POST", token, form });
      setTitle(""); setSubcategory(""); setMainColor(""); setFile(null);
      if (fileRef.current) fileRef.current.value = "";
      onSaved?.();
    } catch (e) {
      setErr(e.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <label>Title (optional)
        <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="e.g., Blue Oxford Shirt" />
      </label>

      <div className="row">
        <label>Slot
          <select value={slot} onChange={e=>setSlot(e.target.value)}>
            {SLOTS.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </label>
        <label>Subcategory
          <input value={subcategory} onChange={e=>setSubcategory(e.target.value)} placeholder="e.g., shirt, jeans, sneakers" />
        </label>
      </div>

      <div className="row">
        <label>Style
          <select value={style} onChange={e=>setStyle(e.target.value)}>
            {STYLES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </label>
        <label>Main color
          <input value={mainColor} onChange={e=>setMainColor(e.target.value)} placeholder="e.g., blue, white, black" />
        </label>
      </div>

      <label>Image
        <input ref={fileRef} type="file" accept="image/*" onChange={e=>setFile(e.target.files?.[0] || null)} required />
      </label>

      {err && <div className="error">{err}</div>}
      <button className="btn primary" disabled={busy}>{busy ? "Uploading..." : "Upload"}</button>
    </form>
  );
}