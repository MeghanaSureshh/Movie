import React, { useEffect, useState } from "react";
import { collection, getDocs, addDoc, deleteDoc, doc } from "firebase/firestore";
import { db } from "../../firebaseConfig"; // your firebase config import

function ManageMovies() {
  const [movies, setMovies] = useState([]);
  const [newMovie, setNewMovie] = useState({
    title: "",
    director: "",
    description: "",
    releaseDate: "",
    duration: "",
    price: "",
    timing: "",
  });
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    async function fetchMovies() {
      try {
        const moviesCollection = collection(db, "movies");
        const moviesSnapshot = await getDocs(moviesCollection);
        const moviesList = moviesSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setMovies(moviesList);
      } catch (error) {
        console.error("Error fetching movies: ", error);
      }
    }
    fetchMovies();
  }, []);

  const handleChange = (e) => {
    setNewMovie({ ...newMovie, [e.target.name]: e.target.value });
  };

  const handleAddMovie = async (e) => {
    e.preventDefault();

    if (
      !newMovie.title ||
      !newMovie.director ||
      !newMovie.description ||
      !newMovie.releaseDate ||
      !newMovie.duration ||
      !newMovie.price ||
      !newMovie.timing
    ) {
      alert("Please fill all fields.");
      return;
    }

    try {
      setAdding(true);

      const docRef = await addDoc(collection(db, "movies"), {
        ...newMovie,
      });

      const addedMovie = { id: docRef.id, ...newMovie };

      setMovies((prevMovies) => [...prevMovies, addedMovie]);

      setNewMovie({
        title: "",
        director: "",
        description: "",
        releaseDate: "",
        duration: "",
        price: "",
        timing: "",
      });

      alert("Movie added successfully!");

    } catch (error) {
      console.error("Error adding movie: ", error);
      alert("Failed to add movie. Try again.");
    } finally {
      setAdding(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteDoc(doc(db, "movies", id));
      setMovies(movies.filter((movie) => movie.id !== id));
    } catch (error) {
      console.error("Error deleting movie: ", error);
    }
  };

  // Optional: Format release date display to dd-mm-yyyy
  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    if (isNaN(date)) return dateStr;
    const day = ("0" + date.getDate()).slice(-2);
    const month = ("0" + (date.getMonth() + 1)).slice(-2);
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };

  // --- START GRADIENT BACKGROUND ANIMATION STYLES ---
  // These styles are injected directly into the component's render
  // and handle the full viewport background and the noise overlay.
  const wrapperStyles = {
    minHeight: '100vh', // Ensure it covers the entire viewport height
    width: '100%',
    position: 'relative',
    overflow: 'hidden', // Crucial to contain the background animation
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start', // Align content to the top
    alignItems: 'center',
    padding: '20px',
    boxSizing: 'border-box',
    // Background properties are now handled by the pseudo-element in CSS
  };

  const contentContainerStyles = { // This will wrap the title, form, and list
    maxWidth: "600px",
    width: "100%",
    backgroundColor: "rgba(255, 255, 255, 0.95)", // Slightly transparent white
    borderRadius: "15px", // Slightly more rounded
    boxShadow: "0 8px 30px rgba(0, 0, 0, 0.2)", // More prominent shadow
    padding: "30px", // More padding
    boxSizing: "border-box",
    zIndex: 2, // Ensure content is above background
    position: "relative",
    marginTop: "50px", // Space from top (e.g., Navbar)
    marginBottom: "50px", // Space at bottom
  };

  // CSS for the animated gradient background and noise effect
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
      background: url('data:image/svg+xml;base64,PHN2ZyB2aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZmlsdGVyIGlkPSJuIj48ZmVDb2xvck1hdHJpeCBpbi1jb2xvcj0iQWxyYWkiIHJlc3VsdD0iYSIgVHlwZT0ibWF0cml4IiB2YWx1ZXM9IjAgMCAwIDAgMCAwIDAgMCAwIDAgMCAwIDAgMCAwIDAgMCAwIC4wNyAwIi8+PGZlTm9pc2UgaW49ImEiIHR5cGU9InR1cmJ1bGVuY2UiIGJhc2VGcmVxdWVuY3k9IjAuNiIgY3ZGdXJ5PSIxLjgiIG9jdGF2ZXM9IjMiIHNlYW1UeXBlPSJub25lIiByZXN1bHQ9ImIiLz48ZmVCbGVuZCBpbj0ic291cmNlR3JhcGhpYyIgaW4yPSJiIiBvcGVyYXRvcj0ibXVsdGlwbHkiLz48L2ZpbHRlcj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjRkZGRkZGIiBmaWx0ZXI9InVybCgjbikiLz48L3N2Z2c+') repeat;
      opacity: 0.1; /* Adjust opacity for subtle noise */
      animation: noiseAnimation 0.5s infinite alternate; /* Fast, subtle noise animation */
      pointer-events: none; /* Ensure it doesn't block interactions */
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
  `;
  // --- END GRADIENT BACKGROUND ANIMATION STYLES ---

  // Component-specific styles for elements (form, inputs, buttons, list items)
  const formStyles = {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  };
  const inputStyles = {
    padding: "12px",
    fontSize: "1rem",
    borderRadius: "6px",
    border: "1px solid #ccc",
  };
  const addButtonStyles = {
    padding: "12px",
    backgroundColor: "#007bff", // Default blue
    color: "#fff",
    fontSize: "1rem",
    fontWeight: "bold",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    transition: "background-color 0.2s ease-in-out", // Smooth transition
  };
  const addButtonHoverStyles = {
    backgroundColor: "#28a745", // Green on hover
  };

  const listStyles = {
    listStyleType: "none",
    padding: 0,
    marginTop: "25px", // Space above list
  };
  const listItemStyles = {
    backgroundColor: "#f8f9fa", // Lighter background for list items
    padding: "14px 18px",
    borderRadius: "8px",
    marginBottom: "12px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
    fontSize: "1rem",
    transition: "transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out", // Smooth transition for lift
  };
  const listItemHoverStyles = {
    transform: "translateY(-5px)", // Lifts the list item up
    boxShadow: "0 5px 15px rgba(0,0,0,0.15)", // Larger shadow on lift
  };

  const deleteButtonStyles = {
    backgroundColor: "rgb(211, 26, 26)", // Default light red
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    padding: "6px 12px",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "background-color 0.2s ease-in-out", // Smooth transition
  };
  const deleteButtonHoverStyles = {
    backgroundColor: "rgb(133, 45, 45)", // Darker red on hover
  };

  // State variables for managing hover effects
  const [hoveredAddButton, setHoveredAddButton] = useState(false);
  const [hoveredListItemId, setHoveredListItemId] = useState(null);
  const [hoveredDeleteButtonId, setHoveredDeleteButtonId] = useState(null);


  return (
    <>
      {/* Inject global CSS for the background animation */}
      <style>{gradientAnimationCss}</style>

      {/* Main wrapper for the entire page content and background */}
      <div style={wrapperStyles}>
        {/* This div acts as the animated background layer */}
        <div className="gradient-background-wrapper"></div>

        {/* This div contains all your visible content (form, list, title) */}
        <div style={contentContainerStyles}>
          <h1 style={styles.title}>Manage Movies</h1>

          <div style={styles.formBox}>
            <form onSubmit={handleAddMovie} style={formStyles}>
              <input
                type="text"
                name="title"
                placeholder="Movie Title"
                value={newMovie.title}
                onChange={handleChange}
                style={inputStyles}
              />
              <input
                type="text"
                name="director"
                placeholder="Director"
                value={newMovie.director}
                onChange={handleChange}
                style={inputStyles}
              />
              <textarea
                name="description"
                placeholder="Description"
                value={newMovie.description}
                onChange={handleChange}
                style={{ ...inputStyles, height: "80px" }}
              />
              <input
                type="date"
                name="releaseDate"
                placeholder="Release Date"
                value={newMovie.releaseDate}
                onChange={handleChange}
                style={inputStyles}
              />
              <input
                type="text"
                name="duration"
                placeholder="Duration (e.g. 2hr 15min)"
                value={newMovie.duration}
                onChange={handleChange}
                style={inputStyles}
              />
              <input
                type="text"
                name="price"
                placeholder="Price (e.g. 250)"
                value={newMovie.price}
                onChange={handleChange}
                style={inputStyles}
              />
              <input
                type="text"
                name="timing"
                placeholder="Timing (e.g. 10:00 AM, 4:00 PM)"
                value={newMovie.timing}
                onChange={handleChange} // Corrected: was inputStyles
                style={inputStyles}
              />

              <button
                type="submit"
                style={{
                  ...addButtonStyles,
                  ...(hoveredAddButton ? addButtonHoverStyles : {}),
                }}
                onMouseEnter={() => setHoveredAddButton(true)}
                onMouseLeave={() => setHoveredAddButton(false)}
                disabled={adding}
              >
                {adding ? "Adding..." : "Add Movie"}
              </button>
            </form>
          </div>

          <ul style={listStyles}>
            {movies.map((movie) => (
              <li
                key={movie.id}
                style={{
                  ...listItemStyles,
                  ...(hoveredListItemId === movie.id ? listItemHoverStyles : {}),
                }}
                onMouseEnter={() => setHoveredListItemId(movie.id)}
                onMouseLeave={() => setHoveredListItemId(null)}
              >
                <div>
                  <strong>{movie.title}</strong> by {movie.director} - {movie.duration}
                  <br />
                  Release Date: {formatDate(movie.releaseDate)} <br />
                  Price: {movie.price ? `₹${movie.price}` : "N/A"} <br />
                  Timing: {movie.timing || "N/A"}
                </div>
                <button
                  onClick={() => handleDelete(movie.id)}
                  style={{
                    ...deleteButtonStyles,
                    ...(hoveredDeleteButtonId === movie.id ? deleteButtonHoverStyles : {}),
                  }}
                  onMouseEnter={() => setHoveredDeleteButtonId(movie.id)}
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
}

// Static styles object (good practice to define outside the component)
const styles = {
  // `container` is now functionally replaced by wrapperStyles and contentContainerStyles.
  // Keeping `styles` object structure for `title` and `formBox` for clarity.
  title: {
    textAlign: "center",
    marginBottom: "20px",
    fontSize: "2.2rem",
    color: "#333",
  },
  formBox: {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
    marginBottom: "25px",
  },
  // Individual input/button/list item styles are defined as separate objects above
  // (e.g., formStyles, inputStyles, etc.) for easier conditional styling.
};

export default ManageMovies;