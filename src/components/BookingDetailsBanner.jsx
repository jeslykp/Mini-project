import React, { useEffect, useState } from "react";

export default function BookingDetailsBanner() {
    const bookingDetails= JSON.parse(localStorage.getItem("bookingDetails"));

    if (!bookingDetails) return null;

    const { pickup, dropoff, pickupDate, dropoffDate } = bookingDetails;
    return (
        <div className="w-full bg-black text-white min-h-[80px] flex items-center px-4 md:px-6 py-4">
            <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row gap-4 md:gap-6 justify-between">
                <div className="bg-yellow-400 text-black p-3 md:p-4 rounded-md text-sm md:text-base w-full md:w-1/2">
                    <p className="break-words">
                        <strong>Pickup:</strong> {pickup} <br className="block md:hidden" />
                    </p>
                    <strong>Date:</strong> {pickupDate}

                </div>
                <div className="bg-yellow-400 text-black p-3 md:p-4 rounded-md text-sm md:text-base w-full md:w-1/2">
                    <p className="break-words">
                        <strong>Dropoff:</strong> {dropoff} <br className="block md:hidden" />
                    </p>
                    <strong>Date:</strong> {dropoffDate}
                </div>
            </div>
        </div>
    );
}
