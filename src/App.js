import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

import { auth, db } from "./firebaseConfig";
import Navbar from "./components/Navbar";

// Pages
import Register from "./components/Register";
import Login from "./components/Login";
import AdminDashboard from "./components/AdminDashboard";
import UserDashboard from "./components/UserDashboard";
import MovieList from "./components/MovieList";
import AdminPanel from "./components/Admin/AdminPanel";
import ManageMovies from "./components/Admin/ManageMovies";
import ManageTheatres from "./components/Admin/ManageTheatres";
import BookingPage from "./pages/BookingPage";
import BookingHistory from "./pages/BookingHistory";

function App() {
  const [role, setRole] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        const userRef = doc(db, "users", user.uid);
        const userSnap = await getDoc(userRef);
        const userData = userSnap.data();
        setRole(userData?.role || null);
      } else {
        setRole(null);
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <Router>
      {/* Pass role to ConditionalNavbar */}
      <ConditionalNavbar role={role} />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Register />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/panel" element={<AdminPanel />} />
        <Route path="/admin/manage-movies" element={<ManageMovies />} />
        <Route path="/admin/manage-theatres" element={<ManageTheatres />} />

        {/* User Routes */}
        <Route path="/user" element={<UserDashboard />} />
        <Route path="/user/movies" element={<MovieList />} />
        <Route path="/user/book/:movieId" element={<BookingPage />} />
        <Route path="/user/bookings" element={<BookingHistory />} />
      </Routes>
    </Router>
  );
}

// Conditional Navbar inside Router, so useLocation works here
function ConditionalNavbar({ role }) {
  const location = useLocation();

  // Hide Navbar on login and register page
  if (location.pathname === "/" || location.pathname === "/login" || location.pathname === "/register") {
    return null;
  }

  // Show Navbar only if user is logged in
  if (!role) {
    return null;
  }

  // Pass current path so Navbar can conditionally hide buttons (like Dashboard)
  return <Navbar role={role} currentPath={location.pathname} />;
}

export default App;
