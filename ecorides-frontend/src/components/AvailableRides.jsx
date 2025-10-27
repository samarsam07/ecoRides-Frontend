import React, { useState, useEffect } from 'react';
import './AvailableRides.css';
import RideDetail from './RideDetail';
import { getAvailableRides, joinRide } from '../services/api'; // Use the api service

const AvailableRides = ({ onBack }) => {
  const [availableRides, setAvailableRides] = useState([]);
  const [selectedRide, setSelectedRide] = useState(null);

  useEffect(() => {
    const fetchRides = async () => {
      try {
        const response = await getAvailableRides();
        // Filter out rides that aren't available
        const filtered = response.data.filter(ride => ride.status === 'REQUESTED');
        setAvailableRides(filtered);
      } catch (error) {
        console.error('Failed to fetch available rides:', error);
      }
    };
    fetchRides();
  }, []);
  
  const handleConfirmJoin = async () => {
    if (!selectedRide) return;
    try {
      await joinRide(selectedRide.rideId);
      alert(`Successfully requested to join ride organized by ${selectedRide.organizerName}!`);
      setSelectedRide(null); // Go back to the list
      // Optionally, refresh the list of rides
    } catch (error) {
      console.error('Failed to join ride:', error);
      alert('Failed to join ride. You may have already joined or the ride is full.');
    }
  };

  if (selectedRide) {
    return (
      <RideDetail
        ride={selectedRide}
        onBack={() => setSelectedRide(null)}
        onConfirmJoin={handleConfirmJoin}
      />
    );
  }

  return (
    <div className="rides-container">
      <div className="rides-header">
        <button className="back-button" onClick={onBack}>
          &larr; Back to Home
        </button>
        <h2 className="rides-title">Available Rides</h2>
      </div>
      <div className="rides-list">
        {availableRides.length > 0 ? (
          availableRides.map((ride) => (
            <div key={ride.rideId} className="ride-card">
              <div className="ride-details">
                <div className="ride-path">
                  <h3>{ride.source}</h3>
                  <span>&rarr;</span>
                  <h3>{ride.destination}</h3>
                </div>
                <p className="organizer">
                  Organized by: <strong>{ride.organizerName}</strong>
                </p>
              </div>
              <div className="ride-info">
                <p className="price">₹{ride.costPerPassenger}</p>
                <p className="seats">
                  {ride.capacity - ride.currentUsers} of {ride.capacity} seats left
                </p>
                <button className="join-button" onClick={() => setSelectedRide(ride)}>
                  View & Join Ride
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="no-rides-message">
            No available rides at the moment. Please check back later!
          </p>
        )}
      </div>
    </div>
  );
};

export default AvailableRides;