import React from 'react';
// Remove unused imports like useState, useEffect, RideChat, decodeJwt
import './RideDetail.css';

// Component only receives ride, onBack, onConfirmJoin
const RideDetail = ({ ride, onBack, onConfirmJoin }) => {

  // No more showChat state or useEffect needed here

  return (
    <div className="ride-detail-container">
      <div className="detail-header">
        <button className="back-button" onClick={onBack}>
          &larr; Back to Rides
        </button>
      </div>

      <div className="detail-card">
        {/* Ride Path */}
        <div className="detail-path">
          <div>
            <p className="location-label">FROM</p>
            <h3 className="location-name">{ride.source}</h3>
          </div>
          <span className="arrow">&rarr;</span>
          <div>
            <p className="location-label">TO</p>
            <h3 className="location-name">{ride.destination}</h3>
          </div>
        </div>

        {/* Organizer Info */}
        <div className="section">
          <h4 className="section-title">Organizer Details</h4>
          <div className="organizer-info">
            <p>
              <strong>Name:</strong> {ride.organizerName}
            </p>
          </div>
        </div>

        {/* Passengers Info */}
        <div className="section">
          <h4 className="section-title">Who's Going ({ride.passengers?.length || 0}/{ride.capacity})</h4>
          <div className="passenger-list">
            {(ride.passengers && ride.passengers.length > 0) ? (
              ride.passengers.map((passenger, index) => (
                <div key={passenger.userId || index} className="passenger-tag">
                  {passenger.userName}
                </div>
              ))
            ) : (
              <p className="no-passengers">Be the first to join!</p>
            )}
          </div>
        </div>

        {/* Action Button - Only Join */}
        <div className="confirmation-footer">
          <div className="price-tag">
            <span>₹{ride.costPerPassenger}</span>
            <p>per seat</p>
          </div>
          {/* Removed button group, only join button remains */}
          <button className="confirm-button" onClick={onConfirmJoin}>
            Request to Join Ride
          </button>
        </div>
      </div>
    </div>
  );
};

export default RideDetail;