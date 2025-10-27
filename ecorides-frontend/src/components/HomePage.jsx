import React, { useState } from 'react';
import AvailableRides from './AvailableRides';
import OfferRide from './OfferRide';
import MyRides from './MyRides';
import MyJoinedRides from './MyJoinedRides'; // 1. Import the new component

const HomePage = ({ onLogout }) => {
  // 2. Add 'joined-rides' to possible views
  const [view, setView] = useState('find'); // 'find', 'offer', 'my-rides', 'joined-rides'

  const renderView = () => {
    switch (view) {
      case 'offer':
        return <OfferRide onBack={() => setView('find')} />;
      case 'my-rides':
        return <MyRides onBack={() => setView('find')} />;
      // 3. Add case for the new component
      case 'joined-rides':
        return <MyJoinedRides onBack={() => setView('find')} />;
      case 'find':
      default:
        return <AvailableRides />; // Still default view
    }
  };

  return (
    <div className="homepage-container">
      <nav className="navbar">
        <h1 className="logo" onClick={() => setView('find')}>EcoRides</h1> {/* Link logo back to find */}
        <div className="nav-buttons">
          <button onClick={() => setView('find')}>Find a Ride</button>
          <button onClick={() => setView('offer')}>Offer a Ride</button>
          <button onClick={() => setView('my-rides')}>My Organized Rides</button>
          {/* 4. Add button for Joined Rides */}
          <button onClick={() => setView('joined-rides')}>My Joined Rides</button>
          <button onClick={onLogout} className="btn-logout">Logout</button>
        </div>
      </nav>
      <main className="main-content">
        {renderView()}
      </main>
    </div>
  );
};

export default HomePage;