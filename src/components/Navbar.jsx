import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { auth } from "../firebaseConfig";
import { signOut } from "firebase/auth";

function Navbar({ role }) {
  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;

  // State for hover effects
  const [hoveredLink, setHoveredLink] = useState(null); // Tracks which link is hovered for underline effect and zoom
  const [hoveredLogout, setHoveredLogout] = useState(false); // Tracks logout button hover for shimmer effect

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  // --- Dynamic CSS for keyframes ---
  const dynamicNavbarCss = `
    /* Keyframes for logout button border pulse/shimmer */
    @keyframes logoutShimmer {
      0% {
        box-shadow: 0 0 0px rgba(255, 255, 255, 0);
      }
      50% {
        box-shadow: 0 0 15px rgba(255, 255, 255, 0.7); /* Stronger white glow */
      }
      100% {
        box-shadow: 0 0 0px rgba(255, 255, 255, 0);
      }
    }

    /* Keyframes for underline reveal */
    @keyframes underlineReveal {
      from { transform: scaleX(0); }
      to { transform: scaleX(1); }
    }
  `;

  // Common props for navigation links including hover logic
  const commonLinkProps = (linkKey) => ({
    onMouseEnter: () => setHoveredLink(linkKey),
    onMouseLeave: () => setHoveredLink(null),
    style: {
      ...styles.link,
      // Apply zoom-in effect to ALL links when hovered (including Movies and Theatres)
      transform: hoveredLink === linkKey ? "scale(1.05)" : "scale(1)", // Zoom in by 5%
      // Apply Dashboard specific hover color
      ...(linkKey === "dashboard" && hoveredLink === "dashboard" ? styles.dashboardLinkHover : {}),
      // Add a transition for the transform property (and color)
      transition: "transform 0.3s ease-out, color 0.3s ease", // Smooth zoom transition
    },
  });

  return (
    <>
      {/* Inject dynamic CSS for keyframes */}
      <style>{dynamicNavbarCss}</style>

      <nav style={styles.nav}>
        <h2 style={styles.logo}>🎬 Movie Booking</h2>

        <div style={styles.links}>
          {role === "admin" && (
            <>
              {currentPath === "/admin/panel" && (
                <Link to="/admin/panel" {...commonLinkProps("dashboard")}>
                  Dashboard
                  {/* Underline for Dashboard link */}
                  <span style={{
                    ...styles.underline,
                    backgroundColor: "rgb(172, 27, 27)", // Explicit color for dashboard underline
                    animation: hoveredLink === "dashboard" ? "underlineReveal 0.3s forwards" : "none",
                  }}></span>
                </Link>
              )}

              <Link to="/admin/manage-movies" {...commonLinkProps("movies")}>
                Movies
                {/* Underline for Movies link */}
                <span style={{
                  ...styles.underline,
                  backgroundColor: "rgb(172, 27, 27)", // Explicit color for movies underline
                  animation: hoveredLink === "movies" ? "underlineReveal 0.3s forwards" : "none",
                }}></span>
              </Link>
              <Link to="/admin/manage-theatres" {...commonLinkProps("theatres")}>
                Theatres
                {/* Underline for Theatres link */}
                <span style={{
                  ...styles.underline,
                  backgroundColor: "rgb(172, 27, 27)", // Explicit color for theatres underline
                  animation: hoveredLink === "theatres" ? "underlineReveal 0.3s forwards" : "none",
                }}></span>
              </Link>
            </>
          )}

          {role === "user" && (
            <>
              <Link to="/user/movies" {...commonLinkProps("userMovies")}>
                Movies
                {/* Underline for User Movies link */}
                <span style={{
                  ...styles.underline,
                  backgroundColor: "rgb(172, 27, 27)", // Explicit color for user movies underline
                  animation: hoveredLink === "userMovies" ? "underlineReveal 0.3s forwards" : "none",
                }}></span>
              </Link>
              <Link to="/user/bookings" {...commonLinkProps("myBookings")}>
                My Bookings
                {/* Underline for My Bookings link */}
                <span style={{
                  ...styles.underline,
                  backgroundColor: "rgb(172, 27, 27)", // Explicit color for my bookings underline
                  animation: hoveredLink === "myBookings" ? "underlineReveal 0.3s forwards" : "none",
                }}></span>
              </Link>
            </>
          )}

          {!role && (
            <>
              <Link to="/login" {...commonLinkProps("login")}>
                Login
                {/* Underline for Login link */}
                <span style={{
                  ...styles.underline,
                  backgroundColor: "rgb(172, 27, 27)", // Explicit color for login underline
                  animation: hoveredLink === "login" ? "underlineReveal 0.3s forwards" : "none",
                }}></span>
              </Link>
              <Link to="/register" {...commonLinkProps("register")}>
                Register
                {/* Underline for Register link */}
                <span style={{
                  ...styles.underline,
                  backgroundColor: "rgb(172, 27, 27)", // Explicit color for register underline
                  animation: hoveredLink === "register" ? "underlineReveal 0.3s forwards" : "none",
                }}></span>
              </Link>
            </>
          )}

          {role && (
            <button
              onClick={handleLogout}
              style={{
                ...styles.logoutButton,
                // Apply shimmer animation when hovered
                animation: hoveredLogout ? "logoutShimmer 1.5s ease-in-out infinite" : "none",
              }}
              onMouseEnter={() => setHoveredLogout(true)}
              onMouseLeave={() => setHoveredLogout(false)}
            >
              Logout
            </button>
          )}
        </div>
      </nav>
    </>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 20px",
    backgroundColor: "#222",
    color: "white",
    position: "relative",
    zIndex: 100,
    boxShadow: "0 2px 10px rgba(0,0,0,0.3)",
  },
  logo: {
    margin: 0,
    color: "white",
    fontSize: "1.8rem",
    letterSpacing: "1px",
    textShadow: "2px 2px 5px rgba(0,0,0,0.5)",
  },
  links: {
    display: "flex",
    alignItems: "center",
    gap: "25px",
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontWeight: "bold",
    position: "relative",
    padding: "5px 0",
    fontSize: "1.05rem",
    display: "inline-block", // Crucial for `transform`
    // The transition property is now handled within commonLinkProps for the zoom effect
  },
  underline: {
    content: '""',
    position: "absolute",
    left: "0",
    bottom: "0",
    width: "100%",
    height: "2px",
    backgroundColor: "rgb(172, 27, 27)", // Default underline color (red)
    transform: "scaleX(0)",
    transformOrigin: "bottom left",
    transition: "transform 0.3s ease-out",
  },
  dashboardLinkHover: {
    color: "#ffd700",
  },
  logoutButton: {
    padding: "8px 18px",
    backgroundColor: "rgb(172, 27, 27)", // Base red for logout button
    color: "white",
    border: "none",
    cursor: "pointer",
    borderRadius: "25px",
    transition: "background-color 0.3s ease, transform 0.15s ease-out, box-shadow 0.15s ease-out",
    position: "relative",
    overflow: "hidden",
    zIndex: 1,
    fontWeight: "bold",
    letterSpacing: "0.5px",
  },
};

export default Navbar;