import React, { useState } from "react";

const SLOTS = ["top","bottom","shoes","outerwear","accessory"];
const STYLES = ["casual","smart_casual","formal","sport"];

export default function EditItemModal({ item, onClose, onSave }) {
  const [title, setTitle] = useState(item.title || "");
  const [slot, setSlot] = useState(item.slot || "top");
  const [subcategory, setSubcategory] = useState(item.subcategory || "");
  const [style, setStyle] = useState(item.style || "casual");
  const [mainColor, setMainColor] = useState(item.mainColor || "");

  function submit(e) {
    e.preventDefault();
    onSave({ title, slot, subcategory, style, mainColor });
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e=>e.stopPropagation()}>
        <h3>Edit item</h3>
        <form className="form" onSubmit={submit}>
          <label>Title
            <input value={title} onChange={e=>setTitle(e.target.value)} />
          </label>
          <div className="row">
            <label>Slot
              <select value={slot} onChange={e=>setSlot(e.target.value)}>
                {SLOTS.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </label>
            <label>Subcategory
              <input value={subcategory} onChange={e=>setSubcategory(e.target.value)} />
            </label>
          </div>
          <div className="row">
            <label>Style
              <select value={style} onChange={e=>setStyle(e.target.value)}>
                {STYLES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </label>
            <label>Main color
              <input value={mainColor} onChange={e=>setMainColor(e.target.value)} />
            </label>
          </div>
          <div className="row end mt8">
            <button type="button" className="btn light" onClick={onClose}>Cancel</button>
            <button className="btn primary">Save</button>
          </div>
        </form>
      </div>
    </div>
  );
}