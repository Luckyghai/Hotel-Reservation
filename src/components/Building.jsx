
import React from 'react';

const Building = ({ rooms }) => {
    const reversedFloors = [...rooms].reverse();

    return (
        <div className="relative mx-auto max-w-5xl perspective-[2000px]">
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 text-slate-300 font-bold text-6xl opacity-10 pointer-events-none tracking-[1rem] whitespace-nowrap">
                HOTEL TOWER
            </div>

            <div className="flex flex-col gap-3 py-6 relative z-10">
                {reversedFloors.map((floorRooms) => {
                    const floorNumber = floorRooms[0].floor;

                    return (
                        <div key={floorNumber} className="group flex items-center gap-6">
                            <div className="w-24 text-right">
                                <span className="text-xs font-bold tracking-wider text-slate-400 uppercase block">Level</span>
                                <span className="text-2xl font-bold text-slate-700 font-mono">
                                    {floorNumber < 10 ? `0${floorNumber}` : floorNumber}
                                </span>
                            </div>

                            <div className="flex-1 relative">
                                <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-slate-300 via-slate-200 to-transparent"></div>

                                <div className="flex flex-wrap gap-2 sm:gap-3 p-2 transition-all duration-500 rounded-xl hover:bg-white/50 hover:shadow-sm">
                                    {floorRooms.map((room) => (
                                        <div
                                            key={room.roomNumber}
                                            className={`
                                  room-card 
                                  ${room.isBooked
                                                    ? 'room-booked animate-pulse-once'
                                                    : 'room-available'}
                              `}
                                            title={`Room ${room.roomNumber}`}
                                        >
                                            {room.roomNumber}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="mt-8 flex justify-center items-center gap-8 text-sm text-slate-500 font-medium">
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-white border border-slate-300"></div>
                    <span>Available</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-rose-500 border border-rose-600 shadow-sm"></div>
                    <span>Booked</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-gradient-to-r from-indigo-500 to-violet-500 shadow-sm"></div>
                    <span>Selection</span>
                </div>
            </div>
        </div>
    );
};

export default Building;
