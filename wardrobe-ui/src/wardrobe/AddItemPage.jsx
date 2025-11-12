import React from "react";
import { useAuth } from "../auth/AuthContext";
import UploadItem from "./UploadItem";
import { useNavigate, Link } from "react-router-dom";

export default function AddItemPage() {
  const { token } = useAuth();
  const nav = useNavigate();

  return (
    <div>
      <div className="row" style={{justifyContent:"space-between", marginBottom: "0.75rem"}}>
        <h2>Add Item</h2>
        <Link className="btn light" to="/wardrobe">← Back to Wardrobe</Link>
      </div>
      <div className="card" style={{maxWidth: 720}}>
        <UploadItem
          token={token}
          onSaved={() => nav("/wardrobe")}
        />
      </div>
    </div>
  );
}