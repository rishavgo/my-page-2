import React, { useState } from "react";

const roomData = [
  { floor: 1, rooms: [101, 102, 103, 104] },
  { floor: 2, rooms: [201, 202, 203, 204] },
  { floor: 3, rooms: [301] },
];

const RoomSelection = () => {
  const [selectedRoom, setSelectedRoom] = useState(null);

  // Flatten all rooms
  const allRooms = roomData.flatMap((floor) => floor.rooms);
  const numberOfRooms = allRooms.length;

  return (
    <div className="border border-slate-200 bg-white rounded-xl p-6 w-full max-w-[1250px] font-inter">
      <h2 className="text-[16px] font-bold leading-6 text-gray-900 mb-5">
        Room Selection
      </h2>

      <div
        className={`grid grid-cols-${numberOfRooms} gap-4`}
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${numberOfRooms}, 1fr)`,
        }}
      >
        {allRooms.map((room) => {
          const isSelected = selectedRoom === room;
          return (
            <div
              key={room}
              onClick={() => setSelectedRoom(room)}
              className={`h-[75px] rounded-lg flex flex-col items-center justify-center text-center cursor-pointer 
                border text-base leading-6 font-bold 
                ${isSelected ? "bg-black text-white border-black" : "bg-white text-black border-slate-300"} 
                transition-colors duration-200`}
            >
              <span>Room</span>
              <span>{room}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RoomSelection;
