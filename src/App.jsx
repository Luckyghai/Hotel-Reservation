
import React, { useState } from 'react';
import Building from './components/Building';
import Controls from './components/Controls';
import { generateInitialState, findOptimalBooking } from './utils/bookingLogic';

function App() {
  const [rooms, setRooms] = useState(generateInitialState());
  const [numRooms, setNumRooms] = useState(1);
  const [message, setMessage] = useState('');

  const flashMessage = (msg) => {
    setMessage(msg);
    setTimeout(() => setMessage(''), 4000);
  };

  const handleBook = () => {
    if (numRooms < 1 || numRooms > 5) {
      flashMessage('⚠ Cannot book more than 5 rooms per guest.');
      return;
    }

    const booking = findOptimalBooking(rooms, numRooms);

    if (booking) {
      const newRooms = rooms.map(floorRooms =>
        floorRooms.map(room => {
          const isSelected = booking.find(b => b.roomNumber === room.roomNumber);
          if (isSelected) {
            return { ...room, isBooked: true };
          }
          return room;
        })
      );
      setRooms(newRooms);

      const roomList = booking.map(r => r.roomNumber).sort((a, b) => a - b).join(', ');
      flashMessage(`✅ Successfully booked rooms: ${roomList}`);
    } else {
      flashMessage('❌ Not enough rooms available to fulfill this request.');
    }
  };

  const handleReset = () => {
    setRooms(generateInitialState());
    flashMessage('System reset to initial state.');
  };

  const handleRandom = () => {
    const newRooms = rooms.map(floorRooms =>
      floorRooms.map(room => ({
        ...room,
        isBooked: Math.random() < 0.4
      }))
    );
    setRooms(newRooms);
    flashMessage('Random occupancy generated.');
  };

  return (
    <div className="min-h-screen bg-slate-100 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-100/40 via-slate-100 to-slate-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-4 tracking-tight">
            Hotel <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">Reservation</span>
          </h1>
          <p className="text-slate-500 max-w-lg mx-auto text-lg leading-relaxed">
            Smart algorithm for optimal room allocation minimizing travel time.
          </p>
        </div>

        <div className="relative z-20 -mb-10">
          <Controls
            numRooms={numRooms}
            setNumRooms={setNumRooms}
            onBook={handleBook}
            onReset={handleReset}
            onRandom={handleRandom}
          />
        </div>

        <div className={`
             fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500
             ${message ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'}
        `}>
          <div className="glass-panel py-3 px-6 rounded-full flex items-center gap-3 shadow-2xl backdrop-blur-xl border-white/50">
            <span className="font-medium text-slate-800">{message}</span>
          </div>
        </div>

        <div className="mt-8">
          <Building rooms={rooms} />
        </div>
      </div>
    </div>
  );
}

export default App;
