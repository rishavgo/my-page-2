import React, { useState } from "react";
import DashboardIcon from "../icons/DashboardIcon";
import RoomBookingIcon from "../icons/RoomBookingIcon";
import RestaurantIcon from "../icons/RestaurantIcon";
import ExpensesIcon from "../icons/ExpensesIcon";
import SettingsIcon from "../icons/SettingsIcon";
import BurgerIcon from "../icons/BurgerIcon";
import GridIcon from "../icons/GridIcon";
import CircleIcon from "../icons/CircleIcon";

const menuItems = [
  { Icon: DashboardIcon, label: "Dashboard" },
  { Icon: RoomBookingIcon, label: "Room Booking" },
  { Icon: RestaurantIcon, label: "Restaurant" },
  { Icon: ExpensesIcon, label: "Expenses" },
  { Icon: SettingsIcon, label: "Settings" },
];

const Sidebar = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);

  const handleToggle = () => setIsExpanded((prev) => !prev);

  return (
    <div
      className={`h-screen bg-[#0D0C0C] flex flex-col transition-all duration-300 ease-in-out
        ${isExpanded ? "w-[260px] pl-4 pr-4" : "w-[120px]"} pt-8 pb-4 font-inter`}
      style={{ fontFamily: "Inter, sans-serif" }} // ✅ Apply Inter globally
    >
      {/* Top: Burger */}
      <div className="flex justify-center w-full">
        <button
          onClick={handleToggle}
          className="w-12 h-12 rounded-[8px] border border-[#D0D5DD] bg-white flex items-center justify-center"
        >
          {isExpanded ? (
            <span className="text-[#0D0C0C] text-xl font-bold">×</span>
          ) : (
            <BurgerIcon />
          )}
        </button>
      </div>

      {/* Center: Navigation Items */}
      <div className="flex-1 mt-[48px] flex flex-col items-center gap-[24px]">
        {menuItems.map(({ Icon, label }, index) => {
          const isActive = index === activeIndex;
          const textColor = isActive ? "text-black" : "text-[#D0D5DD]";
          const layout = isExpanded ? "flex-row" : "flex-col";
          const justify = isExpanded ? "justify-start" : "justify-center";
          const rounded = isExpanded && isActive ? "rounded-none" : "rounded-[12px]";
          const padding = isExpanded ? "px-4" : "px-3";
          const bg = isActive ? "bg-[#F6FEFC]" : "hover:bg-[#1A1A1A]";
          const iconColor = isActive ? "#000000" : "#D0D5DD";

          return (
            <div
              key={label}
              onClick={() => setActiveIndex(index)}
              className={`cursor-pointer w-[88px] ${
                isExpanded ? "w-full" : ""
              } h-[84px] ${padding} ${rounded} flex ${layout} items-center ${justify} gap-2
              transition-all duration-300 ease-in-out ${bg} font-inter`}
            >
              {/* Icon */}
              <div className="transition-colors duration-300">
                <Icon color={iconColor} />
              </div>

              {/* Label */}
              <span
                className={`font-medium ${textColor} ${
                  isExpanded ? "text-sm text-left" : "text-xs text-center"
                } whitespace-nowrap transition-colors duration-300 font-inter`}
              >
                {label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Bottom Section */}
      <div className="flex flex-col items-center gap-3 mt-3 mb-3 font-inter">
        <div className="w-5 h-5 transition-colors duration-300">
          <GridIcon />
        </div>
        <div className="w-10 h-10 transition-colors duration-300">
          <CircleIcon />
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
