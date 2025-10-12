import React from 'react';
import './OfferRide.css'; // We will create this CSS file next

const OfferRide = ({ onBack }) => {
  const handleSubmit = (event) => {
    event.preventDefault();
    // In a real app, you would gather the form data and send it to your backend API
    const formData = new FormData(event.target);
    const rideDetails = Object.fromEntries(formData.entries());
    console.log('Creating ride with details:', rideDetails);
    alert('Ride created successfully! (Check console for details)');
    onBack(); // Go back to the homepage after submission
  };

  return (
    <div className="offer-ride-container">
      <div className="form-header">
        <button className="back-button" onClick={onBack}>
          &larr; Back to Home
        </button>
        <h2 className="form-title">Offer a New Ride</h2>
      </div>
      <form className="offer-ride-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="source">Source</label>
          <input
            type="text"
            id="source"
            name="source"
            placeholder="e.g., Connaught Place, Delhi"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="destination">Destination</label>
          <input
            type="text"
            id="destination"
            name="destination"
            placeholder="e.g., Cyber Hub, Gurugram"
            required
          />
        </div>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="costPerPassenger">Cost per Passenger (₹)</label>
            <input
              type="number"
              id="costPerPassenger"
              name="costPerPassenger"
              placeholder="e.g., 150"
              min="1"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="capacity">Available Seats</label>
            <input
              type="number"
              id="capacity"
              name="capacity"
              placeholder="e.g., 3"
              min="1"
              max="6"
              required
            />
          </div>
        </div>
        <button type="submit" className="create-ride-button">
          Create Ride
        </button>
      </form>
    </div>
  );
};

export default OfferRide;