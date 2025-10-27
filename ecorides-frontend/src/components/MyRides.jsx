import React, { useState, useEffect } from 'react';
import './MyRides.css';
import { getMyOrganizedRides } from '../services/api'; // Use the api service

// Helper function remains the same...
const getStatusClass = (status) => {
    // ...
};

const MyRides = ({ onBack }) => {
  const [myRides, setMyRides] = useState([]);

  useEffect(() => {
    const fetchMyRides = async () => {
      try {
        const response = await getMyOrganizedRides();
        setMyRides(response.data);
      } catch (error) {
        console.error('Failed to fetch my rides:', error);
      }
    };
    fetchMyRides();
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
                        <span className="passenger-name">{p.userName}</span>
                        <span className="passenger-phone">{p.phoneNumber}</span>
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