import React from 'react';
import './OfferRide.css';
import { createRide } from '../services/api';

const OfferRide = ({ onBack }) => {
  const handleSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const rideDetails = {
      source: formData.get('source'),
      destination: formData.get('destination'),
      totalCost: parseInt(formData.get('totalCost'), 10),
      capacity: parseInt(formData.get('capacity'), 10),
      // 1. Get the new 'currentUsers' value from the form
      currentUsers: parseInt(formData.get('currentUsers'), 10),
    };

    // Basic validation: current users cannot exceed capacity
    if (rideDetails.currentUsers >= rideDetails.capacity) {
      alert('Current users cannot be equal to or exceed the available seats (capacity).');
      return; // Stop submission
    }
     if (rideDetails.currentUsers < 0) {
      alert('Current users cannot be negative.');
      return; // Stop submission
    }


    try {
      await createRide(rideDetails);
      alert('Ride created successfully!');
      onBack();
    } catch (error) {
      console.error('Failed to create ride:', error);
      alert('Failed to create ride. Please try again.');
    }
  };

  return (
    <div className="offer-ride-container">
      {/* ... header remains the same ... */}
      <form className="offer-ride-form" onSubmit={handleSubmit}>
        {/* Source and Destination inputs remain the same */}
        <div className="form-group">
          <label htmlFor="source">Source</label>
          <input type="text" id="source" name="source" placeholder="e.g., Connaught Place, Delhi" required />
        </div>
        <div className="form-group">
          <label htmlFor="destination">Destination</label>
          <input type="text" id="destination" name="destination" placeholder="e.g., Cyber Hub, Gurugram" required />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="totalCost">Total Trip Cost (₹)</label>
            <input type="number" id="totalCost" name="totalCost" placeholder="e.g., 450" min="1" required />
          </div>
          <div className="form-group">
            <label htmlFor="capacity">Total Seats in Car</label> {/* Changed label for clarity */}
            <input type="number" id="capacity" name="capacity" placeholder="e.g., 4" min="1" max="8" required />
          </div>
        </div>

        {/* 2. Add the new input field for Current Users */}
        <div className="form-group">
          <label htmlFor="currentUsers">Users Already in Car (excluding driver)</label>
          <input
            type="number"
            id="currentUsers"
            name="currentUsers"
            placeholder="e.g., 0 or 1"
            min="0"
            required
            defaultValue="0" 
          />
        </div>

        <button type="submit" className="create-ride-button">
          Create Ride
        </button>
      </form>
    </div>
  );
};

export default OfferRide;