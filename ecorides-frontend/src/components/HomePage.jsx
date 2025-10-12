import React, { useState } from 'react';
import './HomePage.css';
import AvailableRides from './AvailableRides';
import OfferRide from './OfferRide';
import MyRides from './MyRides'; // 1. Import the new component

const HomePage = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  // 2. Add 'my-rides' to the possible views
  const [view, setView] = useState('home'); // 'home', 'find', 'offer', 'my-rides'

  // --- Render different components based on the current view ---
  if (view === 'find') {
    return <AvailableRides onBack={() => setView('home')} />;
  }
  if (view === 'offer') {
    return <OfferRide onBack={() => setView('home')} />;
  }
  // 3. Add the new condition to render MyRides
  if (view === 'my-rides') {
    return <MyRides onBack={() => setView('home')} />;
  }

  return (
    <div className="homepage-container">
      <nav className="navbar">
        <div className="nav-content">
          <h1 className="logo">EcoRides</h1>
          <div className="nav-buttons">
            {isLoggedIn ? (
              <>
                {/* 4. Add the "My Rides" button for logged-in users */}
                <button className="btn-my-rides" onClick={() => setView('my-rides')}>
                  My Rides
                </button>
                <button
                  onClick={() => setIsLoggedIn(false)}
                  className="btn-logout"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                {/* We can also log in the user for demo purposes */}
                <button className="btn-login" onClick={() => setIsLoggedIn(true)}>
                  Login
                </button>
                <button className="btn-register">Register</button>
              </>
            )}
          </div>
        </div>
      </nav>

      <main className="main-content">
        <h2 className="main-heading">
          Share Your Journey with <span>EcoRides</span>
        </h2>
        <p className="sub-heading">
          An affordable, sustainable, and community-driven carpooling platform.
        </p>

        <div className="action-buttons">
          <a
            href="#"
            className="btn-primary"
            onClick={(e) => { e.preventDefault(); setView('find'); }}
          >
            Find a Ride
          </a>
          {/* 5. Show "Offer a Ride" only if logged in */}
          {isLoggedIn && (
             <a
              href="#"
              className="btn-secondary"
              onClick={(e) => { e.preventDefault(); setView('offer'); }}
            >
              Offer a Ride
            </a>
          )}
        </div>
      </main>
    </div>
  );
};

export default HomePage;