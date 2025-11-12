import React from "react";
import { apiBase } from "../api/client";

export default function OutfitCard({ outfit }) {
  return (
    <div className="card" style={{ padding: "0.8rem" }}>
      <div className="row" style={{ justifyContent: "space-between", marginBottom: ".5rem" }}>
        <h4 style={{ margin: 0 }}>Suggested outfit</h4>
      </div>

      {/* <div className="gallery" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
        {outfit.items.map((it) => {
          const src = it.imageUrl?.startsWith("http") ? it.imageUrl : `${apiBase}${it.imageUrl}`;
          return (
            <div key={it.id} className="item-card">
              <div className="image-wrap">
                <img src={src} alt={it.title || it.subcategory || it.slot} />
              </div>
              <div className="item-body">
                <div className="item-title">{it.title || it.subcategory || it.slot}</div>
                <div className="chips">
                  <span className="chip">{it.slot}</span>
                  {it.subcategory && <span className="chip">{it.subcategory}</span>}
                  <span className="chip">{it.style}</span>
                  {it.mainColor && <span className="chip">{it.mainColor}</span>}
                </div>
              </div>
            </div>
          );
        })}
      </div> */}
        <div className="outfit-gallery">
        {outfit.items.map((it) => {
            const src = it.imageUrl?.startsWith("http") ? it.imageUrl : `${apiBase}${it.imageUrl}`;
            return (
            <div key={it.id} className="item-card">
                <div className="image-wrap">
                <img className="item-img" src={src} alt={it.title || it.subcategory || it.slot} />
                </div>
                <div className="item-body">
                <div className="item-title">{it.title || it.subcategory || it.slot}</div>
                <div className="chips">
                    <span className="chip">{it.slot}</span>
                    {it.subcategory && <span className="chip">{it.subcategory}</span>}
                    <span className="chip">{it.style}</span>
                    {it.mainColor && <span className="chip">{it.mainColor}</span>}
                </div>
                </div>
            </div>
            );
        })}
        </div>

      <div className="muted" style={{ marginTop: ".6rem" }}>{outfit.reason}</div>
    </div>
  );
}