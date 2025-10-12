import React from 'react';
import './RideDetail.css';

const RideDetail = ({ ride, onBack, onConfirmJoin }) => {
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
              <strong>Name:</strong> {ride.organizer.name}
            </p>
            <p>
              <strong>Contact:</strong> {ride.organizer.phone}
            </p>
          </div>
        </div>

        {/* Passengers Info */}
        <div className="section">
          <h4 className="section-title">Who's Going ({ride.passengers.length}/{ride.capacity})</h4>
          <div className="passenger-list">
            {ride.passengers.length > 0 ? (
              ride.passengers.map((passenger, index) => (
                <div key={index} className="passenger-tag">{passenger.name}</div>
              ))
            ) : (
              <p className="no-passengers">Be the first to join!</p>
            )}
          </div>
        </div>

        {/* Action Button */}
        <div className="confirmation-footer">
          <div className="price-tag">
            <span>₹{ride.costPerPassenger}</span>
            <p>per seat</p>
          </div>
          <button className="confirm-button" onClick={onConfirmJoin}>
            Confirm & Pay to Join
          </button>
        </div>
      </div>
    </div>
  );
};

export default RideDetail;