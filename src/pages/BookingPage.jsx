import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  doc,
  getDoc,
  collection,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";
import { db, auth } from "../firebaseConfig";
import { onAuthStateChanged } from "firebase/auth";
// No Timestamp import needed for this page

const totalSeats = 30;

function BookingPage() {
  const { movieId } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [user, setUser] = useState(null);
  const [bookingLoading, setBookingLoading] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    async function fetchMovie() {
      setLoading(true);
      try {
        const docRef = doc(db, "movies", movieId);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setMovie(docSnap.data());
        } else {
          alert("Movie not found");
          navigate("/user/movies");
        }
      } catch (error) {
        console.error("Error fetching movie:", error);
      } finally {
        setLoading(false);
      }
    }
    if (movieId) fetchMovie();
  }, [movieId, navigate]);

  const toggleSeat = (seatNumber) => {
    setSelectedSeats((prev) =>
      prev.includes(seatNumber)
        ? prev.filter((seat) => seat !== seatNumber)
        : [...prev, seatNumber]
    );
  };

  const confirmBooking = async () => {
    if (!user) {
      alert("You must be logged in to book seats.");
      return;
    }
    if (!movie) {
      alert("Movie details not loaded yet. Please wait.");
      return;
    }
    if (selectedSeats.length === 0) {
      alert("Please select at least one seat.");
      return;
    }

    setBookingLoading(true);

    try {
      const bookingData = {
        movieId,
        movieName: movie.title,
        userId: user.uid,
        seats: selectedSeats,
        price: selectedSeats.length * (movie.price || 150),
        bookedAt: serverTimestamp(),
        movieReleaseDate: movie.releaseDate,
        movieTiming: movie.timing,
      };

      await addDoc(collection(db, "bookings"), bookingData);

      alert(`Booking confirmed! Seats: ${selectedSeats.join(", ")}`);
      navigate("/user/bookings");
    } catch (error) {
      console.error("Error saving booking:", error);
      alert("Failed to confirm booking. Please try again.");
    } finally {
      setBookingLoading(false);
    }
  };

  // --- START WAVE ANIMATION STYLES ---

  const wrapperStyles = {
    minHeight: 'calc(100vh - 60px)', // Adjust 60px for Navbar height
    width: '100%',
    backgroundColor: '#f0f4f8', // Light blue/grey background
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'center',
    padding: '20px',
    boxSizing: 'border-box',
    overflow: 'hidden', // Hide overflow from waves
  };

  const contentStyles = {
    backgroundColor: 'rgba(255, 255, 255, 0.95)', // Almost opaque white
    padding: '30px', // Increased padding for more space
    borderRadius: '10px',
    boxShadow: '0 6px 15px rgba(0, 0, 0, 0.15)',
    maxWidth: '700px', // Keeps content centered and readable
    width: '100%',
    textAlign: 'center',
    marginTop: '50px', // Space from Navbar
    marginBottom: '30px', // Space above the wave container
    color: '#333',
    zIndex: 1, // Ensure content is above waves
    position: 'relative',
    boxSizing: 'border-box',
  };

  const headingStyles = {
    fontSize: '2.2em',
    marginBottom: '20px',
    color: '#2c3e50',
  };

  // CSS for the waves animation
  const waveCss = `
    .wave-container {
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      height: 150px; /* Height of the wave section */
      overflow: hidden;
      z-index: 0;
    }

    .wave-svg {
      position: absolute;
      bottom: 0;
      width: 100%;
      height: 100px; /* SVG internal height */
    }

    .wave-path {
      fill: #a7d9ff; /* Light blue wave color */
      animation: waveAnimation 10s linear infinite alternate; /* Slower animation */
    }

    .wave-path.back {
        fill: #4c82ff; /* Darker blue wave color */
        animation: waveAnimation 15s linear infinite reverse; /* Slower, reversed animation for depth */
        opacity: 0.8;
    }

    @keyframes waveAnimation {
      0% {
        transform: translateX(0);
      }
      100% {
        transform: translateX(-100%);
      }
    }
  `;
  // --- END WAVE ANIMATION STYLES ---

  // Original styles object (kept separate to integrate with the new background)
  const originalStyles = {
    seatsContainer: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(60px, 1fr))", // Responsive seats
      gap: "10px",
      marginBottom: "20px",
      backgroundColor: 'rgba(255, 255, 255, 0.9)', // Light background for seats
      padding: '15px',
      borderRadius: '8px',
      boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
    },
    seat: {
      padding: "15px",
      textAlign: "center",
      borderRadius: "5px",
      userSelect: "none",
      transition: 'background-color 0.3s ease, color 0.3s ease, transform 0.2s ease',
      border: '1px solid #ccc',
    },
    seatHover: {
      transform: 'scale(1.05)',
      boxShadow: '0 0 10px rgba(0,123,255,0.5)',
    },
    button: {
      padding: "12px 24px",
      backgroundColor: "#28a745",
      color: "white",
      border: "none",
      borderRadius: "5px",
      fontSize: "1rem",
      cursor: "pointer",
      transition: 'background-color 0.3s ease, transform 0.2s ease, box-shadow 0.2s ease',
    },
    buttonHover: {
      backgroundColor: "#218838",
      transform: 'translateY(-2px)',
      boxShadow: '0 4px 10px rgba(0,123,255,0.3)',
    },
    buttonDisabled: {
      backgroundColor: "#cccccc",
      cursor: "not-allowed",
    }
  };

  const [hoveredSeat, setHoveredSeat] = useState(null);
  const [buttonHovered, setButtonHovered] = useState(false);

  if (loading) return (
    <div style={{...wrapperStyles, justifyContent: 'center', alignItems: 'center'}}>
      <p style={{...contentStyles, margin: 0, padding: '20px'}}>Loading movie details...</p>
    </div>
  );

  if (!movie) return (
    <div style={{...wrapperStyles, justifyContent: 'center', alignItems: 'center'}}>
      <p style={{...contentStyles, margin: 0, padding: '20px'}}>Movie data could not be loaded.</p>
    </div>
  );

  return (
    <>
      <style>{waveCss}</style> {/* Inject wave styles and keyframes */}

      <div style={wrapperStyles}>
        <div style={contentStyles}> {/* Main content wrapper */}
          <h2 style={headingStyles}>Booking: {movie.title}</h2>
          <p style={{marginBottom: '25px'}}>
            Select your preferred seats for an unforgettable experience.
          </p>

          <h3 style={{color: '#555', marginBottom: '15px'}}>Select Seats:</h3>
          <div style={originalStyles.seatsContainer}>
            {[...Array(totalSeats)].map((_, index) => {
              const seatNumber = index + 1;
              const isSelected = selectedSeats.includes(seatNumber);
              return (
                <div
                  key={seatNumber}
                  onClick={() => toggleSeat(seatNumber)}
                  onMouseEnter={() => setHoveredSeat(seatNumber)}
                  onMouseLeave={() => setHoveredSeat(null)}
                  style={{
                    ...originalStyles.seat,
                    backgroundColor: isSelected ? "#007bff" : "#eee",
                    color: isSelected ? "white" : "black",
                    ...(hoveredSeat === seatNumber && !isSelected ? originalStyles.seatHover : {}), // Apply hover only if not selected
                  }}
                >
                  {seatNumber}
                </div>
              );
            })}
          </div>

          <button
            onClick={confirmBooking}
            onMouseEnter={() => setButtonHovered(true)}
            onMouseLeave={() => setButtonHovered(false)}
            style={{
              ...originalStyles.button,
              ...(bookingLoading || !user || selectedSeats.length === 0 ? originalStyles.buttonDisabled : {}),
              ...(buttonHovered && !(bookingLoading || !user || selectedSeats.length === 0) ? originalStyles.buttonHover : {}),
            }}
            disabled={bookingLoading || !user || selectedSeats.length === 0}
          >
            {bookingLoading ? "Booking..." : "Confirm Booking"}
          </button>
        </div>

        {/* Wave SVG Container */}
        <div className="wave-container">
          <svg className="wave-svg" viewBox="0 24 150 28" preserveAspectRatio="none">
            <defs>
              <path id="wave" d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z" />
            </defs>
            <g className="parallax">
              <use xlinkHref="#wave" x="48" y="0" className="wave-path" fill="rgba(167,217,255,0.7)" />
              <use xlinkHref="#wave" x="48" y="3" className="wave-path" fill="rgba(167,217,255,0.5)" />
              <use xlinkHref="#wave" x="48" y="5" className="wave-path" fill="rgba(167,217,255,0.3)" />
              <use xlinkHref="#wave" x="48" y="7" className="wave-path back" fill="#4c82ff" /> {/* Deeper wave */}
            </g>
          </svg>
        </div>
      </div>
    </>
  );
}

export default BookingPage;