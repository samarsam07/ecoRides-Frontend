import React, { useState, useEffect } from 'react';
import RideChat from './RideChat';
import { getMyJoinedRides } from '../services/api'; // We'll add this API call next
import './MyRides.css'; // Reuse styles from MyOrganizedRides for consistency
import { decodeJwt } from '../utils/jwtUtils'; // Import the JWT decoder utility

const MyJoinedRides = ({ onBack }) => {
  const [joinedRides, setJoinedRides] = useState([]);
  const [selectedChatRideId, setSelectedChatRideId] = useState(null);
  const [currentUserUsername, setCurrentUserUsername] = useState('');

  useEffect(() => {
    // Fetch username from JWT
    const token = localStorage.getItem('jwt_token');
    if (token) {
      const decoded = decodeJwt(token);
      if (decoded && decoded.sub) {
        setCurrentUserUsername(decoded.sub);
      }
    }

    // Fetch the rides the user has joined
    const fetchJoinedRides = async () => {
      try {
        const response = await getMyJoinedRides(); // API call to get joined rides
        // The backend returns RideParticipantDto, we need the RideDto inside it
        const rides = response.data.map(participantDto => participantDto.ride);
        setJoinedRides(rides);
      } catch (error) {
        console.error('Failed to fetch joined rides:', error);
        setJoinedRides([]); // Set to empty array on error
      }
    };

    fetchJoinedRides();
  }, []);

  // Show Chat view if a ride chat is selected
  if (selectedChatRideId && currentUserUsername) {
    return (
      <RideChat
        rideId={selectedChatRideId}
        currentUserUsername={currentUserUsername}
        onBack={() => setSelectedChatRideId(null)}
      />
    );
  }

  // --- Render list of joined rides ---
  return (
    <div className="my-rides-container"> {/* Reuse class */}
      <div className="my-rides-header"> {/* Reuse class */}
        <button className="back-button" onClick={onBack}>
          &larr; Back to Home
        </button>
        <h2 className="my-rides-title">My Joined Rides</h2> {/* Changed Title */}
      </div>
      <div className="my-rides-list"> {/* Reuse class */}
        {joinedRides.length > 0 ? (
          joinedRides.map((ride) => (
            <div key={ride.rideId} className="my-ride-card"> {/* Reuse class */}
              <div className="card-header"> {/* Reuse class */}
                <div className="ride-path"> {/* Reuse class */}
                  <h3>{ride.source} &rarr; {ride.destination}</h3>
                </div>
                {/* Optional: Add status badge if needed */}
                <div className={`status-badge`}> {/* Add getStatusClass if needed */}
                  {ride.status?.replace('_', ' ') || 'UNKNOWN'}
                </div>
              </div>
              <div className="ride-actions"> {/* Add a section for actions */}
                 <p>Organized by: <strong>{ride.organizerName}</strong></p>
                 <button
                   onClick={() => setSelectedChatRideId(ride.rideId)}
                   className="chat-button" // Style this button
                   disabled={!currentUserUsername}
                 >
                   Open Chat
                 </button>
              </div>
            </div>
          ))
        ) : (
          <p>You have not joined any rides yet.</p>
        )}
      </div>
    </div>
  );
};

export default MyJoinedRides;

// Helper function (if needed, otherwise remove)
const getStatusClass = (status) => {
  // ... (same as in MyRides.jsx)
};