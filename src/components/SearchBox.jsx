import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function SearchBox() {
    const navigate = useNavigate();
    const [pickup, setPickup] = useState('');
    const [dropoff, setDropoff] = useState('');
    const [pickupDate, setPickupDate] = useState('');
    const [dropoffDate, setDropoffDate] = useState('');
    const isFormValid = pickup && dropoff && pickupDate && dropoffDate;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!isFormValid) return;

        const formData = {
            pickup,
            dropoff,
            pickupDate,
            dropoffDate
        };

        localStorage.setItem('bookingDetails', JSON.stringify(formData));

        navigate('/cars'); 
    };

    return (
        <div className="w-[80%] flex mx-auto justify-center mt-10 p-10 rounded-md shadow shadow-black">
            <form className="w-[100%] md:w-[80%]" onSubmit={handleSubmit}>
                <div className="flex justify-between mb-3">
                    <label htmlFor="pickup" className="text-sm font-medium text-gray-700">Pickup Location</label>
                    <input
                        type="text"
                        className="w-3/4 text-sm font-medium bg-gray-300 text-gray-600 py-4 px-4 rounded-md"
                        placeholder="Pickup location"
                        value={pickup}
                        onChange={(e) => setPickup(e.target.value)}
                    />
                </div>

                <div className="flex justify-between mb-3">
                    <label htmlFor="dropoff" className="text-sm font-medium text-gray-700">Dropoff Location</label>
                    <input
                        type="text"
                        className="w-3/4 text-sm font-medium bg-gray-300 text-gray-600 py-4 px-4 rounded-md"
                        placeholder="Dropoff location"
                        value={dropoff}
                        onChange={(e) => setDropoff(e.target.value)}
                    />
                </div>

                <div className="flex md:flex-row flex-col justify-between mb-3 mx-auto">
                    <label htmlFor="pickup-date" className="text-sm font-medium text-gray-700 me-3">Pickup Date</label>
                    <input
                        id="pickup-date"
                        type="date"
                        className="w-full md:w-1/2 text-sm font-medium bg-gray-300 text-gray-600 py-4 px-4 rounded-md me-3"
                        value={pickupDate}
                        onChange={(e) => setPickupDate(e.target.value)}
                    />

                    <label htmlFor="dropoff-date" className="text-sm font-medium text-gray-700 me-3">Dropoff Date</label>
                    <input
                        id="dropoff-date"
                        type="date"
                        className="w-full md:w-1/2 text-sm font-medium bg-gray-300 text-gray-600 py-4 px-4 rounded-md"
                        value={dropoffDate}
                        onChange={(e) => setDropoffDate(e.target.value)}
                    />
                </div>

                <div className="flex justify-between mt-10 items-center">
                    <label className="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" className="radio-input hidden" />
                        <span className="custom-radio"></span>
                        <span className="text-sm">Return to same location</span>
                    </label>

                    {isFormValid ? (
                    
                            <button className="drive-button p-2 bg-yellow-400 rounded-md hover:bg-yellow-500 transition">
                                Let's drive
                            </button>
                        
                    ) : (
                        <button
                            type="button"
                            className="drive-button p-2 bg-yellow-300 rounded-md opacity-50 cursor-not-allowed"
                            disabled
                        >
                            Let's drive
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
}
