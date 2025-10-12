import React, { useState, useEffect } from 'react';
import './AvailableRides.css';
import RideDetail from './RideDetail'; // Import the new component

// Mock data with more details for the RideDetail component
const allRidesData = [
  {
    rideId: 1,
    source: 'Connaught Place, Delhi',
    destination: 'Cyber Hub, Gurugram',
    costPerPassenger: 150,
    status: 'REQUESTED',
    organizer: { name: 'Rohan', phone: '9876543210' },
    capacity: 3,
    passengers: [{ name: 'Anjali' }],
  },
  {
    rideId: 2,
    source: 'Saket, Delhi',
    destination: 'Noida Film City',
    costPerPassenger: 120,
    status: 'REQUESTED',
    organizer: { name: 'Priya', phone: '9988776655' },
    capacity: 2,
    passengers: [],
  },
  {
    rideId: 3,
    source: 'Chandni Chowk, Delhi',
    destination: 'IGI Airport',
    costPerPassenger: 250,
    status: 'CONFIRMED', // This ride will not be shown
    organizer: { name: 'Amit', phone: '9123456789' },
    capacity: 4,
    passengers: [{ name: 'Vikram' }, { name: 'Neha' }],
  },
  {
    rideId: 4,
    source: 'IIT Delhi',
    destination: 'Faridabad',
    costPerPassenger: 80,
    status: 'REQUESTED',
    organizer: { name: 'Sunita', phone: '9818181818' },
    capacity: 3,
    passengers: [{ name: 'Karan' }],
  },
];

const AvailableRides = ({ onBack }) => {
  const [availableRides, setAvailableRides] = useState([]);
  const [selectedRide, setSelectedRide] = useState(null); // State for the selected ride

  useEffect(() => {
    const filteredRides = allRidesData.filter(
      (ride) => ride.status === 'REQUESTED'
    );
    setAvailableRides(filteredRides);
  }, []);

  const handleConfirmJoin = () => {
    // In a real app, this would trigger the payment API call
    alert(`Joining ride with ${selectedRide.organizer.name}! Payment flow would start now.`);
    setSelectedRide(null); // Go back to the list after confirming
  };

  // If a ride is selected, render the RideDetail component
  if (selectedRide) {
    return (
      <RideDetail
        ride={selectedRide}
        onBack={() => setSelectedRide(null)}
        onConfirmJoin={handleConfirmJoin}
      />
    );
  }

  // Otherwise, render the list of available rides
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
                  Organized by: <strong>{ride.organizer.name}</strong>
                </p>
              </div>
              <div className="ride-info">
                <p className="price">₹{ride.costPerPassenger}</p>
                <p className="seats">
                  {ride.capacity - ride.passengers.length} of {ride.capacity} seats left
                </p>
                {/* This button now sets the selected ride */}
                <button className="join-button" onClick={() => setSelectedRide(ride)}>
                  Join Ride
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