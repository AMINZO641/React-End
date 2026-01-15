import React, { useState } from "react";
import {  Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Notices from "./pages/Notices";
import AdminDashboard from "./pages/AdminDashboard";
import SignIn from "./pages/SignIn";

function App() {
 
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = () => setIsAuthenticated(true);
  const handleLogout = () => setIsAuthenticated(false);

  return (
    <>
    
      <Navbar isAuthenticated={isAuthenticated} handleLogout={handleLogout} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/notices" element={<Notices />} />

        
        <Route
          path="/admin"
          element={
            isAuthenticated ? <AdminDashboard /> : <Navigate to="/signin" />
          }
        />

       
        <Route
          path="/signin"
          element={<SignIn handleLogin={handleLogin} />}
        />
      </Routes>
    <Footer/>
    </>
  );
}

export default App;
