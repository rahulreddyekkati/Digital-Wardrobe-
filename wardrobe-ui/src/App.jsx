import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import { AuthProvider } from "./auth/AuthContext";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./auth/Login";
import Register from "./auth/Register";
import WardrobePage from "./wardrobe/WardrobePage";
import AddItemPage from "./wardrobe/AddItemPage"; 
import RecommendPage from "./recommend/RecommendPage";

function Home() {
  return (
    <div>
      <h2>Welcome to Your Smart Wardrobe</h2>
      <p className="muted">Manage your wardrobe and get outfit recommendations.</p>

      <div style={{ marginTop: "1rem", display: "flex", gap: "10px" }}>
        <Link to="/wardrobe" className="btn">My Wardrobe</Link>
        <Link to="/recommend" className="btn primary">Outfit Suggestions</Link>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/wardrobe"
            element={
              <ProtectedRoute>
                <WardrobePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/wardrobe/add"
            element={
              <ProtectedRoute>
                <AddItemPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/recommend"
            element={
                <ProtectedRoute>
                <RecommendPage />
                </ProtectedRoute>
            }
            />
        </Routes>
      </main>
    </AuthProvider>
  );
}