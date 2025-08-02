import React from "react";

const ActionButtons = ({ onBack, onSaveNew, onSave }) => {
  return (
    <div className="flex items-center mt-6 w-full max-w-[1250px] font-inter">
      {/* Back Button - Keep fixed on the left */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm font-bold leading-5 hover:bg-gray-50"
      >
        <svg
          width="14"
          height="15"
          viewBox="0 0 14 15"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12.8334 7.50033H1.16675M1.16675 7.50033L7.00008 13.3337M1.16675 7.50033L7.00008 1.66699"
            stroke="#344054"
            strokeWidth="1.66667"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        Back
      </button>

      {/* Move Save buttons to the right */}
      <div className="flex gap-4 ml-auto">
        <button
          onClick={onSaveNew}
          className="bg-[#D08745] hover:bg-[#bb773c] text-white text-sm font-bold leading-5 px-6 py-2 rounded-md"
        >
          Save & New
        </button>
        <button
          onClick={onSave}
          className="bg-[#D08745] hover:bg-[#bb773c] text-white text-sm font-bold leading-5 px-6 py-2 rounded-md"
        >
          Save
        </button>
      </div>
    </div>
  );
};

export default ActionButtons;
