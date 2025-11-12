import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const loc = useLocation();

  return (
    <header className="navbar">
      <div className="nav-left">
        <Link to="/" className="brand">Wardrobe</Link>
        {user && (
            <>
                <Link
                to="/wardrobe"
                className={loc.pathname.startsWith("/wardrobe") ? "active" : ""}
                >
                My Wardrobe
                </Link>

                <Link
                to="/wardrobe/add"
                className={loc.pathname === "/wardrobe/add" ? "active" : ""}
                >
                Add Item
                </Link>

                <Link
                to="/recommend"
                className={loc.pathname === "/recommend" ? "active" : ""}
                >
                Suggestions
                </Link>
            </>
        )}
      </div>
      <div className="nav-right">
        {!user ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="btn small">Register</Link>
          </>
        ) : (
          <>
            <span className="muted">Hi, {user.name}</span>
            <button className="btn small" onClick={logout}>Logout</button>
          </>
        )}
      </div>
    </header>
  );
}