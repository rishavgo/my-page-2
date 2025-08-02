// src/App.jsx
import React from "react";
import Sidebar from "./components/Sidebar";
import CreateRoomBooking from "./components/CreateRoomBooking";
import BookingDates from "./components/BookingDates";
import CustomerDetail from "./components/CustomerDetail";
import RoomSelection from "./components/RoomSelection";
import PriceManagement from "./components/PriceManagement";
import AddPayment from "./components/AddPayment";
import ActionButtons from "./components/ActionButtons"; // ✅ NEWLY ADDED
import "./index.css";

const App = () => {
  // Handlers for action buttons
  const handleBack = () => {
    console.log("Back clicked");
    // You can add navigation logic here
  };

  const handleSaveNew = () => {
    console.log("Save & New clicked");
    // You can add form reset or save-and-clear logic
  };

  const handleSave = () => {
    console.log("Save clicked");
    // You can add form submission logic here
  };

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 bg-white p-6">
        {/* Header */}
        <CreateRoomBooking />

        {/* Booking Dates Section */}
        <div className="mt-6">
          <BookingDates />
        </div>

        {/* Customer Detail Section */}
        <div className="mt-6">
          <CustomerDetail />
        </div>

        {/* Room Selection Section */}
        <div className="mt-6">
          <RoomSelection />
        </div>

        {/* Price Management Section */}
        <div className="mt-6">
          <PriceManagement />
        </div>

        {/* Add Payment Section */}
        <div className="mt-6">
          <AddPayment />
        </div>

        {/* Action Buttons Section */}
        <div className="mt-6">
          <ActionButtons
            onBack={handleBack}
            onSaveNew={handleSaveNew}
            onSave={handleSave}
          />
        </div>
      </div>
    </div>
  );
};

export default App;
