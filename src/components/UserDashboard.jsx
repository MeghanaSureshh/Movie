import React from "react";
// IMPORTANT: Make sure your 'download.jpg' file is located at:
// 'movie-booking-app/src/assets/download.jpg'
import backgroundImage from '../assets/download.jpg'; // This path is correct for the new structure

function UserDashboard() {
  const wrapperStyles = {
    minHeight: 'calc(100vh - 60px)', // Adjust 60px for Navbar height (e.g., if you have a fixed navbar)
    width: '100%',
    // --- Background Image Styles ---
    backgroundImage: `url(${backgroundImage})`, // Uses the imported image as background
    backgroundSize: 'cover', // Ensures the image covers the entire wrapper area
    backgroundPosition: 'center', // Centers the background image
    backgroundRepeat: 'no-repeat', // Prevents the image from tiling
    backgroundAttachment: 'fixed', // Makes the background image fixed relative to the viewport (optional, for scrolling)
    // You can keep a fallback background color in case the image fails to load
    backgroundColor: '#f0f4f8', // Light blue/grey fallback background color
    // --- End Background Image Styles ---
    position: 'relative', // Needed for positioning the wave container inside it
    display: 'flex', // For centering content
    flexDirection: 'column', // Stacks items vertically
    justifyContent: 'flex-start', // Aligns content to the top
    alignItems: 'center', // Centers content horizontally
    padding: '20px', // Adds some padding around the content
    boxSizing: 'border-box', // Includes padding in the element's total width and height
    overflow: 'hidden', // Hides any overflow, especially from the wave animation
  };

  const contentStyles = {
    backgroundColor: 'rgba(255, 255, 255, 0.95)', // Almost opaque white for the central content box
    padding: '30px', // Inner padding of the content box
    borderRadius: '10px', // Rounded corners for the content box
    boxShadow: '0 6px 15px rgba(0, 0, 0, 0.15)', // Soft shadow for depth
    maxWidth: '900px', // Limits the maximum width of the content box
    width: '100%', // Makes the content box take full width up to maxWidth
    textAlign: 'center', // Centers text inside the content box
    marginTop: '50px', // Space from the top of the wrapper
    color: '#333', // Dark grey text color
    zIndex: 1, // Ensures content is above the wave animation
    position: 'relative', // Necessary for z-index to work correctly
  };

  const headingStyles = {
    fontSize: '2.2em', // Larger font size for the heading
    marginBottom: '20px', // Space below the heading
    color: '#2c3e50', // Dark blue heading color
  };

  // CSS for the waves animation.
  // This is injected directly into the component. For more complex CSS,
  // it's generally better to use a dedicated CSS file (e.g., UserDashboard.css)
  // and import it: `import './UserDashboard.css';`
  const waveCss = `
    .wave-container {
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      height: 150px; /* Height of the wave section, adjust as needed */
      overflow: hidden;
      z-index: 0; /* Ensures waves are below the main content box (zIndex: 1) */
    }

    .wave-svg {
      position: absolute;
      bottom: 0;
      width: 100%;
      height: 100px; /* Internal height of the SVG viewBox */
    }

    .wave-path {
      fill: #a7d9ff; /* Light blue wave color */
      animation: waveAnimation 10s linear infinite alternate; /* Main wave animation */
    }

    .wave-path.back {
        fill: #4c82ff; /* Darker blue wave color for the back wave */
        animation: waveAnimation 15s linear infinite reverse; /* Slower, reversed animation for depth */
        opacity: 0.8; /* Slightly transparent for depth effect */
    }

    @keyframes waveAnimation {
      0% {
        transform: translateX(0); /* Start position */
      }
      100% {
        transform: translateX(-100%); /* End position, creates movement */
      }
    }
  `;

  return (
    <>
      {/* Inject the CSS styles for the wave animation into the document */}
      <style>{waveCss}</style>

      {/* Main wrapper div with the background image */}
      <div style={wrapperStyles}>
        {/* Central content box */}
        <div style={contentStyles}>
          <h2 style={headingStyles}>User Dashboard - Book your tickets here.</h2>
          <p>Experience the seamless flow of movie magic!</p>
          {/* You can add more components or content specific to the user dashboard here */}
          {/* For example:
          <TicketSelectionComponent />
          <MovieListingComponent />
          <UserProfileComponent />
          */}
        </div>

        {/* Container for the SVG wave animation */}
        <div className="wave-container">
          <svg className="wave-svg" viewBox="0 24 150 28" preserveAspectRatio="none">
            {/* Define the path for a single wave */}
            <defs>
              <path id="wave" d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z" />
            </defs>
            {/* Group for parallax effect using multiple wave instances */}
            <g className="parallax">
              {/* Use the defined wave path with different offsets and opacities for depth */}
              <use xlinkHref="#wave" x="48" y="0" className="wave-path" fill="rgba(167,217,255,0.7)" />
              <use xlinkHref="#wave" x="48" y="3" className="wave-path" fill="rgba(167,217,255,0.5)" />
              <use xlinkHref="#wave" x="48" y="5" className="wave-path" fill="rgba(167,217,255,0.3)" />
              {/* Deeper wave with a darker color and reversed animation */}
              <use xlinkHref="#wave" x="48" y="7" className="wave-path back" fill="#4c82ff" />
            </g>
          </svg>
        </div>
      </div>
    </>
  );
}

export default UserDashboard;