import React, { useState } from "react";

const brands = [
  "Volkswagen", "Hyundai", "Honda", "Tata", "Kia",
  "Skoda", "MG", "Toyota", "Maruti", "Mahindra"
];

export default function CarSidebarFilter({ filters, setFilters }) {
  const handleCheckboxChange = (category, value) => {
    setFilters(prev => {
      const current = new Set(prev[category]);
      current.has(value) ? current.delete(value) : current.add(value);
      return { ...prev, [category]: current };
    });
  };

  return (
    <div className="w-full md:w-64 bg-white rounded-lg shadow p-4 space-y-6">
     
      <div>
        <h3 className="font-semibold mb-2">Transmission</h3>
        {["Automatic", "Manual"].map(type => (
          <label key={type} className="block">
            <input
              type="checkbox"
              checked={filters.transmission.has(type)}
              onChange={() => handleCheckboxChange("transmission", type)}
              className="mr-2"
            />
            {type}
          </label>
        ))}
      </div>

      <div>
        <h3 className="font-semibold mb-2">Fuel Type</h3>
        {["Petrol", "Diesel", "Electric"].map(fuel => (
          <label key={fuel} className="block">
            <input
              type="checkbox"
              checked={filters.fuel.has(fuel)}
              onChange={() => handleCheckboxChange("fuel", fuel)}
              className="mr-2"
            />
            {fuel}
          </label>
        ))}
      </div>

      <div>
        <h3 className="font-semibold mb-2">Brands</h3>
        {brands.map(brand => (
          <label key={brand} className="block">
            <input
              type="checkbox"
              checked={filters.brand.has(brand)}
              onChange={() => handleCheckboxChange("brand", brand)}
              className="mr-2"
            />
            {brand}
          </label>
        ))}
      </div>
    </div>
  );
}
