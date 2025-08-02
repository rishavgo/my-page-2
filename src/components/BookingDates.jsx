import React, { useRef, useState } from "react";

const CalendarTrigger = ({ inputRef, value, onClick }) => {
  return (
    <div
      className="w-full h-[38px] border border-slate-200 rounded-md px-3 flex items-center justify-between cursor-pointer bg-white text-slate-900 text-sm"
      onClick={onClick}
    >
      <span className={value ? "" : "text-slate-400"}>
        {value || "Select date"}
      </span>
      <svg
        width="17"
        height="19"
        viewBox="0 0 17 19"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M16 7.66667H1M11.8333 1V4.33333M5.16667 1V4.33333M5 17.6667H12C13.4001 17.6667 14.1002 17.6667 14.635 17.3942C15.1054 17.1545 15.4878 16.772 15.7275 16.3016C16 15.7669 16 15.0668 16 13.6667V6.66667C16 5.26654 16 4.56647 15.7275 4.03169C15.4878 3.56129 15.1054 3.17883 14.635 2.93915C14.1002 2.66667 13.4001 2.66667 12 2.66667H5C3.59987 2.66667 2.8998 2.66667 2.36502 2.93915C1.89462 3.17883 1.51217 3.56129 1.27248 4.03169C1 4.56647 1 5.26654 1 6.66667V13.6667C1 15.0668 1 15.7669 1.27248 16.3016C1.51217 16.772 1.89462 17.1545 2.36502 17.3942C2.8998 17.6667 3.59987 17.6667 5 17.6667Z"
          stroke="#344054"
          strokeWidth="1.66667"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

const BookingDates = () => {
  const checkInRef = useRef(null);
  const checkOutRef = useRef(null);

  const [checkInDate, setCheckInDate] = useState("");
  const [checkOutDate, setCheckOutDate] = useState("");

  const formatDate = (value) => {
    if (!value) return "";
    const date = new Date(value);
    return date.toLocaleDateString("en-GB"); // format: dd/mm/yyyy
  };

  return (
    <div className="border border-slate-200 bg-white rounded-xl w-full max-w-[1250px] p-6 font-inter">
      <h2 className="text-[16px] font-bold leading-6 text-gray-900 mb-4">
        Booking Dates
      </h2>

      <div className="flex gap-8">
        {/* Check-In Date */}
        <div className="flex flex-col gap-1 w-full max-w-[460px]">
          <label className="text-[14px] font-medium leading-5 text-slate-700">
            Check-In Date*
          </label>
          <div className="relative">
            <input
              ref={checkInRef}
              type="date"
              className="absolute opacity-0 pointer-events-none"
              onChange={(e) => setCheckInDate(e.target.value)}
            />
            <CalendarTrigger
              inputRef={checkInRef}
              value={formatDate(checkInDate)}
              onClick={() => checkInRef.current?.showPicker()}
            />
          </div>
        </div>

        {/* Check-Out Date */}
        <div className="flex flex-col gap-1 w-full max-w-[460px] ml-6">
          <label className="text-[14px] font-medium leading-5 text-slate-700">
            Check-Out Date*
          </label>
          <div className="relative">
            <input
              ref={checkOutRef}
              type="date"
              className="absolute opacity-0 pointer-events-none"
              onChange={(e) => setCheckOutDate(e.target.value)}
            />
            <CalendarTrigger
              inputRef={checkOutRef}
              value={formatDate(checkOutDate)}
              onClick={() => checkOutRef.current?.showPicker()}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingDates;
