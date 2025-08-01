import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCars } from "../api/fetchCars";
import CarSidebarFilter from "../components/CarSidebarFilter";
import { setSelectedCar } from "../redux/slices/carList";
import ConfirmModal from "../components/Confirmation";
import { useNavigate } from "react-router-dom";
import BookingDetailsBanner from "../components/BookingDetailsBanner";


export default function CarListing() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCarForModal, setSelectedCarForModal] = useState(null);

  useEffect(() => {
    dispatch(fetchCars());

  }, [dispatch]);

  const { carList } = useSelector((state) => state.cars);
  const handleClick = (car) => {
    setSelectedCarForModal(car);
    setIsModalOpen(true);
  };

  const handleConfirm = () => {
    localStorage.setItem("selectedCar", JSON.stringify(selectedCarForModal));
    setIsModalOpen(false);
    navigate("/booking-confirmation");
  };
  const [filters, setFilters] = useState({
    transmission: new Set(),
    fuel: new Set(),
    brand: new Set(),
    seats: new Set(),
  });

  const filteredCars = carList.filter((car) => {
    const t = filters.transmission.size === 0 || filters.transmission.has(car.transmission);
    const f = filters.fuel.size === 0 || filters.fuel.has(car.fuel);
    const b = filters.brand.size === 0 || filters.brand.has(car.brand);
    const s = filters.seats.size === 0 || filters.seats.has(car.seats.toString());

    return t && f && b && s;
  });

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800">
      <BookingDetailsBanner/>
      <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col lg:flex-row gap-6">
        <div className="w-full lg:w-1/4">
          <CarSidebarFilter filters={filters} setFilters={setFilters} />
        </div>

        <div className="w-full lg:w-3/4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredCars.map((car) => (
            <div
              key={car.id}
              className="bg-white hover:bg-yellow-400 rounded-xl shadow-md hover:shadow-lg transition duration-300 overflow-hidden border border-gray-200"
            >
              <h2 className="font-bold text-center mb-3">{car.brand}</h2>
              <img
                src={car.image}
                alt={car.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-800">{car.name}</h3>
                <p className="font-bold text-gray-600">{car.model}</p>
                <p className="text-sm mb-2 bg-gray-200 rounded-sm p-2">
                  {car.transmission} | {car.fuel} | {car.seats} Seater
                </p>
                <p className="font-semibold text-sm"> ₹ {car.price_per_day}/Day</p>
                <div className="flex items-center justify-between mt-4">
                  <div>
                    <p className="text-gray-500 text-sm line-through">{car.originalPrice}</p>
                    <p className="text-xl font-bold text-black">{car.price}</p>
                    {car.deal && (
                      <span className="inline-block bg-green-100 text-green-800 text-xs px-2 py-1 rounded mt-1">
                        {car.deal}
                      </span>
                    )}
                  </div>
                  <button className="bg-blue-600 text-white text-sm px-4 py-2 rounded hover:bg-blue-700 transition" onClick={() => handleClick(car)}
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
      <ConfirmModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleConfirm}
        car={selectedCarForModal}
      />
    </div>
  );
}
