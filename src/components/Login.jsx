import React, { useState } from "react";
import { auth, db } from "../firebaseConfig";
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Fetch user role from Firestore
      const docRef = doc(db, "users", user.uid);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const userData = docSnap.data();
        if (userData.role === "admin") {
          navigate("/admin"); // your admin dashboard route
        } else {
          navigate("/user");  // your user dashboard route
        }
      } else {
        alert("No user data found!");
      }
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <>
      <div className="animated-bg"></div> {/* Animated background */}

      <div className="login-container">
        <form onSubmit={handleLogin} className="login-form">
          <h2>Login</h2>

          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="Enter your email"
            autocomplete="new-password" // Changed to new-password for stricter autofill prevention
            name="email_login_field" // Added a unique, non-standard name
          />

          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="Enter your password"
            autocomplete="new-password" // Changed to new-password for stricter autofill prevention
            name="password_login_field" // Added a unique, non-standard name
          />

          <button type="submit">Login</button>

          <p className="redirect-text">
            Don't have an account? <Link to="/register">Register here</Link>
          </p>
        </form>
      </div>
    </>
  );
}

export default Login;