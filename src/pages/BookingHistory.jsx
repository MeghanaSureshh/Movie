import React, { useEffect, useState } from "react";
import {
  collection,
  query,
  where,
  getDocs,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { db, auth } from "../firebaseConfig";
import { onAuthStateChanged } from "firebase/auth";
import { Timestamp } from "firebase/firestore";

function BookingHistory() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        fetchBookings(user.uid);
      } else {
        setBookings([]);
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const fetchBookings = async (uid) => {
    setLoading(true);
    try {
      const q = query(collection(db, "bookings"), where("userId", "==", uid));
      const querySnapshot = await getDocs(q);
      const userBookings = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setBookings(userBookings);
    } catch (error) {
      console.error("Error fetching bookings:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (bookingId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this booking?"
    );
    if (!confirmDelete) return;

    try {
      await deleteDoc(doc(db, "bookings", bookingId));
      setBookings((prev) =>
        prev.filter((booking) => booking.id !== bookingId)
      );
      alert("Booking deleted successfully.");
    } catch (error) {
      console.error("Error deleting booking:", error);
    }
  };

  // --- START ANIMATION STYLES ---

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

  // Note: contentStyles and headingStyles are adapted from your BookingHistory's original styles
  // to integrate with the new background.
  const contentWrapperStyles = { // Renamed to avoid conflict with the original `styles.container`
    backgroundColor: 'rgba(255, 255, 255, 0.95)', // Almost opaque white
    padding: '20px', // Original padding
    borderRadius: '10px', // Original borderRadius
    boxShadow: '0 6px 15px rgba(0, 0, 0, 0.15)',
    maxWidth: '700px', // Original maxWidth
    margin: '50px auto 20px auto', // Adjust margin-top for Navbar, auto for centering
    color: '#333',
    zIndex: 1, // Ensure content is above waves
    position: 'relative',
    boxSizing: 'border-box', // Ensure padding is included
  };

  const headingStyles = { // Original heading styles
    fontSize: '2em',
    marginBottom: '20px',
    color: '#2c3e50',
    textAlign: 'center', // Ensure heading is centered within its box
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
  // --- END ANIMATION STYLES ---

  // Original styles object (kept separate to integrate the new background)
  const originalStyles = {
    list: {
      listStyle: "none",
      padding: 0,
    },
    item: {
      backgroundColor: "#f8f8f8", // Original item background
      border: "1px solid #ddd",
      borderRadius: "8px",
      padding: "16px",
      marginBottom: "12px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out', // Smooth hover effect
    },
    itemHover: { // Hover style for items
      transform: 'translateY(-3px)',
      boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
    },
    deleteButton: {
      padding: "8px 12px",
      backgroundColor: "#dc3545",
      color: "white",
      border: "none",
      borderRadius: "4px",
      cursor: "pointer",
      transition: 'background-color 0.2s ease-in-out, transform 0.2s ease-in-out', // Smooth hover
    },
    deleteButtonHover: { // Hover style for delete button
      backgroundColor: "#c82333",
      transform: 'scale(1.05)',
    }
  };

  // State to manage hover effects
  const [hoveredItemId, setHoveredItemId] = useState(null);
  const [hoveredDeleteButtonId, setHoveredDeleteButtonId] = useState(null);


  if (loading) return <p style={{ ...contentWrapperStyles, textAlign: 'center' }}>Loading booking history...</p>; // Apply some style to loading text

  return (
    <>
      <style>{waveCss}</style> {/* Inject wave styles and keyframes */}

      <div style={wrapperStyles}>
        <div style={contentWrapperStyles}> {/* Use the new content wrapper style */}
          <h2 style={headingStyles}>Your Booking History</h2>
          {bookings.length === 0 ? (
            <p>No bookings found.</p>
          ) : (
            <ul style={originalStyles.list}>
              {bookings.map((booking) => (
                <li
                  key={booking.id}
                  style={{
                    ...originalStyles.item,
                    ...(hoveredItemId === booking.id ? originalStyles.itemHover : {}),
                  }}
                  onMouseEnter={() => setHoveredItemId(booking.id)}
                  onMouseLeave={() => setHoveredItemId(null)}
                >
                  <div>
                    {/* Display the correct movie name, release date, and timing */}
                    <strong>Movie:</strong> {booking.movieName || "N/A"} <br />
                    <strong>Seat No. :</strong> {booking.seats?.join(", ")} <br />
                    <strong>Total Price:</strong> ₹{booking.price || "N/A"} <br />
                    <strong>Release Date:</strong> {booking.movieReleaseDate || "N/A"} <br />
                    <strong>Timing:</strong> {booking.movieTiming || "N/A"} <br />
                    <strong>Booked On:</strong>{" "}
                    {booking.bookedAt instanceof Timestamp
                      ? booking.bookedAt.toDate().toLocaleString()
                      : "N/A"}
                  </div>
                  <button
                    style={{
                      ...originalStyles.deleteButton,
                      ...(hoveredDeleteButtonId === booking.id ? originalStyles.deleteButtonHover : {}),
                    }}
                    onMouseEnter={() => setHoveredDeleteButtonId(booking.id)}
                    onMouseLeave={() => setHoveredDeleteButtonId(null)}
                    onClick={() => handleDelete(booking.id)}
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          )}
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

export default BookingHistory;