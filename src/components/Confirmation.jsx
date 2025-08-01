// components/ConfirmModal.js
import React from "react";

export default function ConfirmModal({ isOpen, onClose, onConfirm, car }) {
    if (!isOpen) return null;
    const bookingDetails = JSON.parse(localStorage.getItem("bookingDetails"));


    return (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-xl shadow-xl w-80">
                <h2 className="text-lg font-semibold mb-4">Confirm Booking</h2>
                <p className="text-sm mb-4">
                    Are you sure you want to book <span className="font-bold">{car?.name}</span>?
                </p>

                {bookingDetails && (
                    <div className="text-sm  mb-4">
                        <p><strong>Pickup</strong> </p>
                        <p className="bg-yellow-400 p-2 rounded-md">
                            <span><strong>Place:</strong> {bookingDetails.pickup} </span>
                            <span><strong>Date:</strong>   {bookingDetails.pickupDate}</span>
                        </p>

                        <p><strong>Dropoff</strong> </p>
                        <p className="bg-yellow-400 p-2 rounded-md">
                            <span><strong>Place:</strong> {bookingDetails.dropoff}  </span>
                            <span><strong>Date:</strong>   {bookingDetails.dropoffDate}</span>
                        </p>
                    </div>
                )}

                <div className="flex justify-end gap-4">
                    <button
                        className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400"
                        onClick={onClose}
                    >
                        Cancel
                    </button>
                    <button
                        className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
                        onClick={onConfirm}
                    >
                        Confirm
                    </button>
                </div>
            </div>
        </div>
    );
}
