import React, { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebaseConfig";
import { Link } from "react-router-dom";

// Helper function to format date (kept as is)
function formatDate(date) {
  if (!date) return "N/A";
  if (date.toDate) {
    date = date.toDate();
  } else {
    date = new Date(date);
  }
  const day = ("0" + date.getDate()).slice(-2);
  const month = ("0" + (date.getMonth() + 1)).slice(-2);
  const year = date.getFullYear();
  return `${day}-${month}-${year}`;
}

function MovieList() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMovies() {
      try {
        const moviesCollection = collection(db, "movies");
        const moviesSnapshot = await getDocs(moviesCollection);
        const moviesList = moviesSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setMovies(moviesList);
      } catch (error) {
        console.error("Error fetching movies: ", error);
      } finally {
        setLoading(false);
      }
    }
    fetchMovies();
  }, []);

  // State for hover effects
  const [hoveredCardId, setHoveredCardId] = useState(null);
  const [hoveredButtonId, setHoveredButtonId] = useState(null);

  // Define styles as an object
  const styles = {
    container: {
      padding: "20px",
      // The maxWidth ensures the content is centered and readable
      // The background color for the full width area (including sides) will be applied here.
      backgroundColor: "#F5F5F5", // Changed to a slightly darker grey to be noticeable
      minHeight: "calc(100vh - 60px)", // Ensure it takes up sufficient height, considering a Navbar
      boxSizing: "border-box",
      display: "flex", // Use flexbox for central alignment
      flexDirection: "column", // Stack items vertically
      alignItems: "center", // Center horizontally
    },
    contentWrapper: { // A new wrapper for the main content to keep maxWidth logic
      maxWidth: "1200px",
      width: "100%", // Ensure it takes full width up to maxWidth
      margin: "auto", // Center the content wrapper
      backgroundColor: "#fff", // Your middle content background is white
      borderRadius: "10px",
      boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
      padding: "20px", // Padding inside the content wrapper
      boxSizing: "border-box",
    },
    heading: {
      textAlign: "center",
      marginBottom: "30px",
      color: "#333",
    },
    movieGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))",
      gap: "20px",
      justifyContent: "center",
    },
    card: {
      width: "auto",
      border: "1px solid #ccc",
      borderRadius: "10px",
      padding: "15px",
      boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
      textAlign: "left",
      backgroundColor: "#fff", // Card background remains white
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      transition: "transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out",
    },
    cardHover: {
      transform: "translateY(-10px)",
      boxShadow: "0 12px 24px rgba(0,0,0,0.2)",
    },
    // Removed poster and posterPlaceholder styles as they are no longer needed
    title: {
      fontSize: "1.25rem",
      margin: "10px 0 5px", // Adjust margin top if needed after removing image
      fontWeight: "bold",
      color: "#333",
    },
    description: {
      fontSize: "0.95rem",
      marginBottom: "10px",
      color: "#555",
    },
    text: {
      fontSize: "0.9rem",
      marginBottom: "6px",
      color: "#555",
    },
    button: {
      marginTop: "10px",
      width: "100%",
      padding: "10px 20px",
      backgroundColor: "#007bff",
      color: "white",
      border: "none",
      borderRadius: "5px",
      cursor: "pointer",
      fontSize: "1rem",
      transition: "background-color 0.3s ease-in-out",
    },
    buttonHover: {
      backgroundColor: "#28a745",
    },
  };

  if (loading) {
    return (
      <div style={{ ...styles.container, justifyContent: 'center', alignItems: 'center' }}>
        <p>Loading movies...</p>
      </div>
    );
  }

  if (movies.length === 0) {
    return (
      <div style={{ ...styles.container, justifyContent: 'center', alignItems: 'center' }}>
        <p>No movies available currently.</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.contentWrapper}> {/* New wrapper for main content */}
        <h2 style={styles.heading}>Available Movies</h2>
        <div style={styles.movieGrid}>
          {movies.map(movie => (
            <div
              key={movie.id}
              style={{
                ...styles.card,
                ...(hoveredCardId === movie.id ? styles.cardHover : {}),
              }}
              onMouseEnter={() => setHoveredCardId(movie.id)}
              onMouseLeave={() => setHoveredCardId(null)}
            >
              {/* The image rendering block was here and has been removed */}
              <h3 style={styles.title}>{movie.title || "Untitled Movie"}</h3>
              <p style={styles.description}><strong>Description:</strong> {movie.description || "N/A"}</p>
              <p style={styles.text}><strong>Director:</strong> {movie.director || "N/A"}</p>
              <p style={styles.text}><strong>Release Date:</strong> {formatDate(movie.releaseDate)}</p>
              <p style={styles.text}><strong>Duration:</strong> {movie.duration || "N/A"} mins</p>
              <p style={styles.text}><strong>Price:</strong> {movie.price ? `₹${movie.price}` : "N/A"}</p>
              <p style={styles.text}><strong>Timing:</strong> {movie.timing || "N/A"}</p>
              <Link to={`/user/book/${movie.id}`}>
                <button
                  style={{
                    ...styles.button,
                    ...(hoveredButtonId === movie.id ? styles.buttonHover : {}),
                  }}
                  onMouseEnter={() => setHoveredButtonId(movie.id)}
                  onMouseLeave={() => setHoveredButtonId(null)}
                >
                  Book Now
                </button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MovieList;