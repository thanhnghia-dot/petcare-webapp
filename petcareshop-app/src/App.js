import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
} from "react-router-dom";
import { AuthProvider } from "./Context/AuthContext";

// Layout
import Header from "./Component/Layout/Header";
import Footer from "./Component/Layout/Footer";

// Public Pages
import Home from "./Pages/Public/Home";
import About from "./Pages/Public/About";
import Contact from "./Pages/Public/Contact";
import Shop from "./Pages/Public/Shop";

import AdoptDetail from "./Pages/Public/AdoptDetail";

// Auth
import Login from "./Pages/Auth/Login";
import Register from "./Pages/Auth/Register";

// Owner
import OwnerDashboard from "./Pages/Owner/OwnerDashboard";
import OwnerPets from "./Pages/Owner/OwnerPetsHealth";

import OwnerAppointments from "./Pages/Owner/OwnerAppointments";
import OwnerCart from "./Pages/Owner/OwnerCart";

// Vet
import VetDashboard from "./Pages/Vet/VetDashboard";

// Shelter
import ShelterDashboard from "./Pages/Shelter/ShelterDashboard";
import ShelterPets from "./Pages/Shelter/ShelterPets";
import ShelterCareLogs from "./Pages/Shelter/ShelterCareLogs";
import ShelterApplications from "./Pages/Shelter/ShelterApplications";

// Public Layout
function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public pages */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Navigate to="/home" replace />} />
            <Route path="/home" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/adopt/:id" element={<AdoptDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Route>

          {/* Auth pages (không có Header) */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Owner */}
          <Route path="/owner/dashboard" element={<OwnerDashboard />}>
            <Route index element={<OwnerPets />} />
            <Route path="pets" element={<OwnerPets />} />
            <Route path="appointments" element={<OwnerAppointments />} />
            <Route path="cart" element={<OwnerCart />} />
          </Route>

          {/* Vet */}
          <Route path="/vet/dashboard" element={<VetDashboard />}>
            <Route index element={<div>Welcome, Vet!</div>} /> {/* Default */}
          </Route>

          {/* Shelter */}
          <Route
            path="/shelter"
            element={<Navigate to="/shelter/dashboard" replace />}
          />
          <Route path="/shelter/dashboard" element={<ShelterDashboard />} />
          <Route path="/shelter/pets" element={<ShelterPets />} />
          <Route path="/shelter/carelogs" element={<ShelterCareLogs />} />
          <Route
            path="/shelter/applications"
            element={<ShelterApplications />}
          />

          {/* 404 */}
          <Route
            path="*"
            element={<div className="p-6">404 - Trang không tồn tại</div>}
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
