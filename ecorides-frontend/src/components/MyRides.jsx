import React, { useState, useEffect } from 'react';
import './MyRides.css'; // We will create this CSS file next

// Mock data representing rides created by the logged-in user
const myOrganizedRidesData = [
  {
    rideId: 101,
    source: 'India Gate, Delhi',
    destination: 'Kingdom of Dreams, Gurugram',
    status: 'REQUESTED',
    passengers: [
      { name: 'Anjali Sharma', phone: '9876512345' },
      { name: 'Karan Singh', phone: '9988776655' },
    ],
  },
  {
    rideId: 102,
    source: 'Hauz Khas Village, Delhi',
    destination: 'DLF Mall of India, Noida',
    status: 'PENDING_CONFIRMATION',
    passengers: [{ name: 'Priya Verma', phone: '9123456780' }],
  },
  {
    rideId: 103,
    source: 'Delhi University',
    destination: 'Amity University, Noida',
    status: 'CONFIRMED',
    passengers: [
      { name: 'Rahul Mehra', phone: '9555666777' },
      { name: 'Sunita Patil', phone: '9444333222' },
    ],
  },
    {
    rideId: 104,
    source: 'Akshardham Temple',
    destination: 'Faridabad Sector 15',
    status: 'EXPIRED',
    passengers: [],
  },
];

// A helper function to get a color class based on ride status
const getStatusClass = (status) => {
  switch (status) {
    case 'REQUESTED':
      return 'status-requested';
    case 'PENDING_CONFIRMATION':
      return 'status-pending';
    case 'CONFIRMED':
      return 'status-confirmed';
    case 'EXPIRED':
    case 'CANCELLED':
      return 'status-cancelled';
    default:
      return '';
  }
};


const MyRides = ({ onBack }) => {
  const [myRides, setMyRides] = useState([]);

  useEffect(() => {
    // In a real app, you would fetch this data from your backend API
    // for the currently logged-in user.
    setMyRides(myOrganizedRidesData);
  }, []);

  return (
    <div className="my-rides-container">
      <div className="my-rides-header">
        <button className="back-button" onClick={onBack}>
          &larr; Back to Home
        </button>
        <h2 className="my-rides-title">My Organized Rides</h2>
      </div>
      <div className="my-rides-list">
        {myRides.length > 0 ? (
          myRides.map((ride) => (
            <div key={ride.rideId} className="my-ride-card">
              <div className="card-header">
                <div className="ride-path">
                  <h3>{ride.source} &rarr; {ride.destination}</h3>
                </div>
                <div className={`status-badge ${getStatusClass(ride.status)}`}>
                  {ride.status.replace('_', ' ')}
                </div>
              </div>
              <div className="passenger-section">
                <h4>Passengers Joined ({ride.passengers.length})</h4>
                {ride.passengers.length > 0 ? (
                  <ul className="passenger-list">
                    {ride.passengers.map((p, index) => (
                      <li key={index} className="passenger-info">
                        <span className="passenger-name">{p.name}</span>
                        <span className="passenger-phone">{p.phone}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="no-passengers-joined">No one has joined this ride yet.</p>
                )}
              </div>
            </div>
          ))
        ) : (
          <p>You have not organized any rides.</p>
        )}
      </div>
    </div>
  );
};

export default MyRides;