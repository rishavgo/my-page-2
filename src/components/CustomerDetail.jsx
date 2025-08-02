import React, { useState } from "react";

const countries = {
  India: {
    Maharashtra: ["Mumbai", "Pune", "Nagpur"],
    Delhi: ["New Delhi", "Dwarka"],
  },
  USA: {
    California: ["Los Angeles", "San Francisco"],
    Texas: ["Houston", "Dallas"],
  },
};

const CustomerDetail = () => {
  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedState, setSelectedState] = useState("");

  const countryList = Object.keys(countries);
  const stateList = selectedCountry ? Object.keys(countries[selectedCountry]) : [];
  const cityList = selectedState ? countries[selectedCountry][selectedState] : [];

  return (
    <div className="border border-slate-200 bg-white rounded-xl p-6 w-full max-w-[1250px] font-inter">
      <h2 className="text-[16px] font-bold leading-6 text-gray-900 mb-5">
        Customer Detail
      </h2>

      <div className="grid grid-cols-3 gap-6 mb-5">
        {/* Full Name */}
        <div className="flex flex-col gap-1 w-full">
          <label className="text-sm font-medium text-gray-700">
            Full Name
          </label>
          <input
            type="text"
            className="h-[38px] border border-slate-200 rounded-md px-3 text-sm text-gray-700 bg-white focus:outline-none"
          />
        </div>

        {/* Email Address */}
        <div className="flex flex-col gap-1 w-full">
          <label className="text-sm font-medium text-gray-700">
            Email Address
          </label>
          <input
            type="email"
            className="h-[38px] border border-slate-200 rounded-md px-3 text-sm text-gray-700 bg-white focus:outline-none"
          />
        </div>

        {/* Mobile Number */}
        <div className="flex flex-col gap-1 w-full">
          <label className="text-sm font-medium text-gray-700">
            Mobile Number
          </label>
          <input
            type="tel"
            className="h-[38px] border border-slate-200 rounded-md px-3 text-sm text-gray-700 bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Country */}
        <div className="flex flex-col gap-1 w-full">
          <label className="text-sm font-medium text-gray-700">Country</label>
          <select
            value={selectedCountry}
            onChange={(e) => {
              setSelectedCountry(e.target.value);
              setSelectedState("");
            }}
            className="h-[38px] border border-slate-200 rounded-md px-3 text-sm text-gray-700 bg-white focus:outline-none"
          >
            <option value="">Select Country</option>
            {countryList.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
        </div>

        {/* State */}
        <div className="flex flex-col gap-1 w-full">
          <label className="text-sm font-medium text-gray-700">State</label>
          <select
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
            disabled={!selectedCountry}
            className="h-[38px] border border-slate-200 rounded-md px-3 text-sm text-gray-700 bg-white focus:outline-none"
          >
            <option value="">Select State</option>
            {stateList.map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select>
        </div>

        {/* City */}
        <div className="flex flex-col gap-1 w-full">
          <label className="text-sm font-medium text-gray-700">City</label>
          <select
            disabled={!selectedState}
            className="h-[38px] border border-slate-200 rounded-md px-3 text-sm text-gray-700 bg-white focus:outline-none"
          >
            <option value="">Select City</option>
            {cityList.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default CustomerDetail;
