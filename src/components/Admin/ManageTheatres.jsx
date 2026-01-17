import React, { useState, useEffect } from "react";
import "./ManageStyles.css"; // Keep importing for structural styles
import { db } from "../../firebaseConfig";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
} from "firebase/firestore";

const ManageTheatres = () => {
  const [theatreName, setTheatreName] = useState("");
  const [location, setLocation] = useState("");
  const [theatres, setTheatres] = useState([]);
  const [hoveredAddButton, setHoveredAddButton] = useState(false);
  const [hoveredTheatreItemId, setHoveredTheatreItemId] = useState(null);
  const [hoveredDeleteButtonId, setHoveredDeleteButtonId] = useState(null);

  useEffect(() => {
    fetchTheatres();
  }, []);

  const fetchTheatres = async () => {
    const querySnapshot = await getDocs(collection(db, "theatres"));
    const data = querySnapshot.docs.map((doc) => ({
      ...doc.data(),
      id: doc.id,
    }));
    setTheatres(data);
  };

  const addTheatre = async () => {
    if (theatreName && location) {
      await addDoc(collection(db, "theatres"), {
        name: theatreName,
        location: location,
      });
      setTheatreName("");
      setLocation("");
      fetchTheatres();
    } else {
      alert("Please enter both Theatre Name and Location.");
    }
  };

  const deleteTheatre = async (id) => {
    // Optional: Add a confirmation dialog
    if (window.confirm("Are you sure you want to delete this theatre?")) {
      await deleteDoc(doc(db, "theatres", id));
      fetchTheatres();
    }
  };

  // --- START ANIMATED BACKGROUND STYLES (COPIED DIRECTLY FROM ManageMovies.jsx) ---
  const wrapperStyles = {
    minHeight: '100vh',
    width: '100%',
    position: 'relative',
    overflow: 'hidden', // Crucial to contain all background animations
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'center',
    padding: '20px',
    boxSizing: 'border-box',
  };

  const contentContainerStyles = {
    maxWidth: "800px", // Adjusted to match .manage-container max-width
    width: "100%",
    backgroundColor: "rgba(255, 255, 255, 0.95)", // Slightly transparent white
    borderRadius: "15px",
    boxShadow: "0 8px 30px rgba(0, 0, 0, 0.2)",
    padding: "30px",
    boxSizing: "border-box",
    zIndex: 4, // Ensure content is above all background elements
    position: "relative",
    marginTop: "50px", // Space from top (e.g., Navbar)
    marginBottom: "50px", // Space at bottom
  };

  const gradientAnimationCss = `
    body {
      margin: 0;
      overflow-x: hidden; /* Prevent horizontal scroll from animation */
    }

    .gradient-background-wrapper {
      background: linear-gradient(135deg, #A8C0FF, #3F2B96, #C6FFDD); /* Vibrant gradient */
      background-size: 400% 400%; /* Larger size for smooth movement */
      animation: gradientShift 15s ease infinite alternate; /* Slower, smoother animation */
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: 1; /* Below content */
    }

    .gradient-background-wrapper::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      /* SVG data for subtle noise texture */
      background: url('data:image/svg+xml;base64,PHN2ZyB2aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZmlsdGVyIGlkPSJuIj48ZmVDb2xvck1hdHJpeCBpbi1jb2xvcj0iQWxyYWkiIHJlc3VsdD0iYSIgVHlwZT0ibWF0cml4IiB2YWx1ZXM9IjAgMCAwIDAgMCAwIDAgMCAwIDAgMCAwIDAgMCAwIDAgMCAwIC4wNyAwIi8+PGZlTm9pc2UgaW49ImEiIHR5cGU9InR1cmJ1bGVuY2UiIGJhc2VGcmVxdWVuY3k9IjAuNiIgY3ZGdXJ5PSIxLjgiIG9jdGF2ZXM9IjMiIHNlYW1UeXBlPSJub25lIiByZXN1bHQ9ImIiLz48ZmVCbGVuZCBpbj0ic291cmNlR3JhcGhpYyIgaW4yPSJiIiBvcGVyYXRvcj0ibXVsdGlwbHkiLz48L2ZpbHRlcj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjRkZGRkZGIiBmaWx0ZXI9InVybCgjbikiLz48L2Z2Zz+') repeat;
      opacity: 0.1; /* Adjust opacity for subtle noise */
      animation: noiseAnimation 0.5s infinite alternate; /* Fast, subtle noise animation */
      pointer-events: none; /* Ensure it doesn't block interactions */
    }

    .animated-particles {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: 2; /* Above the gradient, below content */
      pointer-events: none;
      /* Using a radial gradient for scattered dots */
      background:
        radial-gradient(circle at 10% 20%, rgba(255,255,255,0.08) 1px, transparent 1px),
        radial-gradient(circle at 30% 70%, rgba(255,255,255,0.06) 1px, transparent 1px),
        radial-gradient(circle at 70% 40%, rgba(255,255,255,0.07) 1px, transparent 1px),
        radial-gradient(circle at 90% 90%, rgba(255,255,255,0.05) 1px, transparent 1px);
      background-size: 150px 150px, 200px 200px, 180px 180px, 160px 160px; /* Varying sizes */
      animation: particleMovement 30s linear infinite; /* Slow, continuous movement */
    }

    /* Flowing Lines Animation Layer (from ManageMovies.jsx) */
    .animated-lines {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: 3; /* Above particles, below content */
      pointer-events: none;
      opacity: 0.1; /* Make them very subtle */
      background:
        linear-gradient(90deg, transparent 50%, rgba(255,255,255,0.1) 50%, transparent 100%),
        linear-gradient(45deg, transparent 50%, rgba(255,255,255,0.08) 50%, transparent 100%),
        linear-gradient(135deg, transparent 50%, rgba(255,255,255,0.06) 50%, transparent 100%);
      background-size: 80px 80px, 100px 100px, 120px 120px; /* Control line density */
      animation: lineFlow 40s linear infinite; /* Slower, continuous flow */
    }

    @keyframes gradientShift {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }

    @keyframes noiseAnimation {
        0% { transform: translate(0, 0); }
        100% { transform: translate(-5%, 5%); }
    }

    @keyframes particleMovement {
        0% { background-position: 0% 0%, 0% 0%, 0% 0%, 0% 0%; }
        100% { background-position: 300px 300px, 400px 400px, 360px 360px, 320px 320px; }
    }

    @keyframes lineFlow {
        0% { background-position: 0 0, 0 0, 0 0; }
        100% { background-position: 500px 0, 500px 0, 500px 0; } /* Move lines horizontally */
    }
  `;
  // --- END ANIMATED BACKGROUND STYLES ---

  // Component-specific styles for elements that need dynamic (hover) changes
  const addButtonStyles = {
    backgroundColor: "#005fa3", // Default blue from your CSS
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "6px",
    cursor: "pointer",
    transition: "background-color 0.3s",
    width: "fit-content", // To make button responsive to content
    whiteSpace: "nowrap", // Prevent text wrapping
    // Align with input group
    alignSelf: "center",
  };
  const addButtonHoverStyles = {
    backgroundColor: "#28a745", // Green on hover as requested
  };

  const theatreItemBaseStyles = {
    background: "#f3f3f3",
    padding: "12px 16px",
    margin: "10px 0",
    borderRadius: "10px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    transition: "transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out", // Smooth transition for lift
    boxShadow: "0 2px 6px rgba(0,0,0,0.05)", // Base shadow
  };

  const theatreItemHoverStyles = {
    transform: "translateY(-5px)", // Lifts the list item up
    boxShadow: "0 8px 20px rgba(0,0,0,0.15)", // Larger shadow on lift
  };

  const deleteButtonBaseStyles = {
    backgroundColor: "rgb(211, 26, 26)", // Base red from your CSS
    color: "white",
    border: "none",
    padding: "10px 0",
    width: "100px",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "background-color 0.3s",
    textAlign: "center",
    flexShrink: 0,
  };

  const deleteButtonHoverStyles = {
    backgroundColor: "rgb(133, 45, 45)", // Darker red on hover from your CSS
  };

  return (
    <>
      {/* Inject global CSS for the background animation */}
      <style>{gradientAnimationCss}</style>

      {/* Main wrapper for the entire page content and background */}
      <div style={wrapperStyles}>
        {/* Layer 1: Gradient Background */}
        <div className="gradient-background-wrapper"></div>

        {/* Layer 2: Particle Animation */}
        <div className="animated-particles"></div>

        {/* Layer 3: Flowing Lines Animation (now from ManageMovies.jsx) */}
        <div className="animated-lines"></div>

        {/* Layer 4: Main Content Container (highest z-index) */}
        <div className="manage-container" style={contentContainerStyles}>
          <h2 className="title">
            🎭 Manage Theatres
          </h2>

          <div className="input-group">
            <input
              type="text"
              placeholder="Theatre Name"
              value={theatreName}
              onChange={(e) => setTheatreName(e.target.value)}
            />
            <input
              type="text"
              placeholder="Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
            <button
              onClick={addTheatre}
              style={{
                ...addButtonStyles,
                ...(hoveredAddButton ? addButtonHoverStyles : {}),
              }}
              onMouseEnter={() => setHoveredAddButton(true)}
              onMouseLeave={() => setHoveredAddButton(false)}
            >
              Add Theatre
            </button>
          </div>

          <ul className="theatre-list">
            {theatres.map((theatre) => (
              <li
                key={theatre.id}
                className="theatre-item"
                style={{
                  ...theatreItemBaseStyles,
                  ...(hoveredTheatreItemId === theatre.id ? theatreItemHoverStyles : {}),
                }}
                onMouseEnter={() => setHoveredTheatreItemId(theatre.id)}
                onMouseLeave={() => setHoveredTheatreItemId(null)}
              >
                <div className="theatre-info">
                  <strong>{theatre.name}</strong>
                  <p>{theatre.location}</p>
                </div>
                <button
                  className="delete-btn"
                  onClick={() => deleteTheatre(theatre.id)}
                  style={{
                    ...deleteButtonBaseStyles,
                    ...(hoveredDeleteButtonId === theatre.id ? deleteButtonHoverStyles : {}),
                  }}
                  onMouseEnter={() => setHoveredDeleteButtonId(theatre.id)}
                  onMouseLeave={() => setHoveredDeleteButtonId(null)}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
};

export default ManageTheatres;