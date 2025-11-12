import React from "react";
import { apiBase } from "../api/client";

export default function ItemCard({ item, onEdit, onDelete }) {
  // If backend ever returns a full URL, don't double-prefix it
  const imageUrl = item.imageUrl?.startsWith("http")
    ? item.imageUrl
    : `${apiBase}${item.imageUrl || ""}`;

  return (
    <div className="card item-card">
        <div className="image-wrap">
            <img className="item-img" src={imageUrl} alt={item.title || item.subcategory || "item"} />
        </div>
        <div className="item-body">
            <div className="item-title">{item.title || "Untitled"}</div>
            <div className="chips">
                <span className="chip">{item.slot}</span>
                {item.subcategory && <span className="chip">{item.subcategory}</span>}
                <span className="chip">{item.style}</span>
                {item.mainColor && <span className="chip">{item.mainColor}</span>}
            </div>
            <div className="row end mt8">
            <button className="btn light" onClick={onEdit}>Edit</button>
            <button className="btn danger" onClick={onDelete}>Delete</button>
            </div>
        </div>
    </div>
  );
}