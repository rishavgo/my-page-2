import React, { useState, useRef, useEffect } from "react";

// SVG Icons
const EyeIcon = ({ className = "w-4 h-4 text-gray-500" }) => (
  <svg
    width="20"
    height="14"
    viewBox="0 0 20 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path
      d="M17.9537 6.20352C18.207 6.55852 18.3337 6.73685 18.3337 6.99935C18.3337 7.26268 18.207 7.44018 17.9537 7.79518C16.8153 9.39185 13.9078 12.8327 10.0003 12.8327C6.09199 12.8327 3.18533 9.39102 2.04699 7.79518C1.79366 7.44018 1.66699 7.26185 1.66699 6.99935C1.66699 6.73602 1.79366 6.55852 2.04699 6.20352C3.18533 4.60685 6.09283 1.16602 10.0003 1.16602C13.9087 1.16602 16.8153 4.60768 17.9537 6.20352Z"
      stroke="#64748B"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12.5 7C12.5 6.33696 12.2366 5.70107 11.7678 5.23223C11.2989 4.76339 10.663 4.5 10 4.5C9.33696 4.5 8.70107 4.76339 8.23223 5.23223C7.76339 5.70107 7.5 6.33696 7.5 7C7.5 7.66304 7.76339 8.29893 8.23223 8.76777C8.70107 9.23661 9.33696 9.5 10 9.5C10.663 9.5 11.2989 9.23661 11.7678 8.76777C12.2366 8.29893 12.5 7.66304 12.5 7Z"
      stroke="#64748B"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const AddIcon = () => (
  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" clipRule="evenodd" d="M5 0C5.55228 0 6 0.447715 6 1V4L9 4C9.55228 4 10 4.44772 10 5C10 5.55228 9.55228 6 9 6H6V9C6 9.55229 5.55228 10 5 10C4.44771 10 4 9.55229 4 9V6H1C0.447715 6 0 5.55228 0 5C5.96046e-08 4.44771 0.447715 4 1 4L4 4V1C4 0.447715 4.44771 0 5 0Z" fill="#98A2B3"/>
  </svg>
);

const EditIcon = () => (
  <svg width="16" height="16" fill="none" stroke="#334155" strokeWidth="1.5" viewBox="0 0 24 24" className="inline-block mr-2" xmlns="http://www.w3.org/2000/svg">
    <path d="M16.862 3.487a2.214 2.214 0 1 1 3.13 3.13L7.473 19.135l-4.17 1.04 1.04-4.17L16.862 3.487Z" />
  </svg>
);

const DeleteIcon = () => (
  <svg width="16" height="16" fill="none" stroke="#DC2626" strokeWidth="1.5" viewBox="0 0 24 24" className="inline-block mr-2" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 7h12M10 11v6M14 11v6M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-12" />
    <path d="M9 7V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3" />
  </svg>
);

const dropdownIcons = {
  UPI: <EyeIcon />, Room: <EyeIcon />, "Room Advance Amt": <EyeIcon />,
  Card: <EditIcon />, Cash: <EditIcon />, Food: <EditIcon />, Bar: <EditIcon />,
};

const CustomDropdown = ({ options, value, onChange, placeholder = "Select" }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const close = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const selected = options.find((opt) => opt.value === value);

  return (
    <div className="relative w-full" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm font-bold leading-5 text-gray-700 flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-blue-100"
      >
        {selected ? (
          <span className="flex items-center gap-2">{selected.icon} {selected.label}</span>
        ) : (
          <span className="text-gray-400">{placeholder}</span>
        )}
        <svg className="w-4 h-4 ml-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <ul className="absolute z-10 mt-1 w-full rounded-md bg-white shadow-lg border border-gray-200 text-sm text-gray-700 font-bold max-h-60 overflow-auto">
          {options.map((opt) => (
            <li
              key={opt.value}
              onClick={() => { onChange(opt.value); setOpen(false); }}
              className="px-3 py-2 hover:bg-gray-100 flex items-center gap-2 cursor-pointer"
            >
              {opt.icon} {opt.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CustomDropdown;
