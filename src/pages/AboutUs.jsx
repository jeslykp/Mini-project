import React from "react";

export default function AboutUs() {
  return (
    <div className="bg-white min-h-screen text-gray-800">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-6 text-center">About Us</h1>

        <p className="mb-6 leading-7">
          <strong>EVM Wheels</strong> is a trusted name in the mobility solutions sector, delivering a
          wide range of self-drive car rental services that are safe, convenient, and reliable.
          We aim to redefine the way people commute and travel by offering a fleet of well-maintained,
          sanitized, and insured cars for your every journey.
        </p>

        <p className="mb-6 leading-7">
          Backed by decades of automotive excellence under the umbrella of the
          <strong> EVM Group</strong>, we are committed to offering world-class services with
          customer satisfaction at the core. Whether it's a quick weekend getaway, a long vacation,
          or a daily commute, EVM Wheels has a car for every need.
        </p>

        <p className="mb-6 leading-7">
          Our locations are strategically placed in major cities across Kerala to ensure easy pickup and drop-off.
          With flexible plans, competitive pricing, and 24x7 customer support, EVM Wheels stands out as your
          go-to car rental solution.
        </p>

        <p className="mb-6 leading-7">
          Experience freedom, flexibility, and comfort — experience <strong>EVM Wheels</strong>.
        </p>

        <div className="mt-10 text-center">
          <img
            src="https://www.evmwheels.com/front-theme/images/about_us_banner.png"
            alt="EVM Wheels"
            className="w-full max-w-xl mx-auto rounded shadow"
          />
        </div>
      </div>
    </div>
  );
}
