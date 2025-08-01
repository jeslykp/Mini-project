import React, { useEffect, useState } from "react";

export default function BookingConfirmation() {
    const bookingDetails = JSON.parse(localStorage.getItem("bookingDetails"));
    const selectedCar = JSON.parse(localStorage.getItem("selectedCar"))
    if (!selectedCar) {
        return <div className="text-center mt-20 text-lg">Loading booking details...</div>;
    }

    return (
        <div className="min-h-screen bg-gray-100 px-4 py-10">
            <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-xl overflow-hidden">
                <div className="bg-blue-600 text-white text-center py-4 text-2xl font-bold">
                    Booking Confirmation
                </div>

                <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-6 ">
                    <div className="flex flex-col items-center text-center">
                        <img
                            src={selectedCar.image}
                            alt={selectedCar.name}
                            className="w-full h-56 object-cover rounded-md mb-4"
                        />
                        <h2 className="text-xl font-bold">{selectedCar.name}</h2>
                        <p className="text-gray-600">{selectedCar.model}</p>
                        <p className="text-sm text-gray-500 mt-2">
                            {selectedCar.transmission} | {selectedCar.fuel} | {selectedCar.seats} Seater
                        </p>
                        <p className="mt-3 text-lg font-bold text-green-700">₹ {selectedCar.price_per_day}/Day</p>
                    </div>

                    <div className="bg-gray-50 rounded-md p-4 bg-yellow-400">
                        <h3 className="text-lg font-semibold mb-4 border-b pb-2">Pickup & Drop Details</h3>

                        <div className="mb-4">
                            <h4 className="font-semibold">Pickup Location</h4>
                            <p>{bookingDetails.pickup}</p>
                            <p>{bookingDetails.pickupDate}</p>
                        </div>

                        <div className="mb-4">
                            <h4 className="font-semibold">Pickup Location</h4>
                            <p>{bookingDetails.dropoff}</p>
                            <p>{bookingDetails.dropoffDate}</p>
                        </div>
                    </div>
                </div>

                <div className="text-center py-4 border-t text-sm text-gray-500">
                    Thank you for booking with us!
                </div>
            </div>
        </div>
    );
}
