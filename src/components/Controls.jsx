
import React from 'react';

const Controls = ({ numRooms, setNumRooms, onBook, onReset, onRandom }) => {
    return (
        <div className="glass-panel rounded-2xl p-6 sm:p-8 mb-12 flex flex-col items-center justify-between gap-6 max-w-4xl mx-auto transform transition-all hover:shadow-2xl">
            <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-6">

                <div className="flex flex-col items-center sm:items-start gap-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                        Guests
                    </label>
                    <div className="flex items-center gap-4 bg-slate-50 rounded-xl p-1 border border-slate-200 shadow-inner">
                        <button
                            onClick={() => setNumRooms(Math.max(1, numRooms - 1))}
                            className="w-10 h-10 flex items-center justify-center text-slate-500 hover:text-indigo-600 hover:bg-white rounded-lg transition-all"
                        >
                            -
                        </button>
                        <input
                            type="number"
                            min="1"
                            max="5"
                            value={numRooms}
                            readOnly
                            className="w-12 text-center text-2xl font-bold text-slate-800 bg-transparent outline-none"
                        />
                        <button
                            onClick={() => setNumRooms(Math.min(5, numRooms + 1))}
                            className="w-10 h-10 flex items-center justify-center text-slate-500 hover:text-indigo-600 hover:bg-white rounded-lg transition-all"
                        >
                            +
                        </button>
                    </div>
                </div>

                <button
                    onClick={onBook}
                    className="btn-primary w-full sm:w-auto min-w-[140px] text-lg"
                >
                    Book Rooms
                </button>
            </div>

            <div className="w-full h-px bg-slate-100"></div>

            <div className="flex gap-4 w-full justify-center sm:justify-end">
                <button
                    onClick={onReset}
                    className="btn-secondary text-sm"
                >
                    Reset System
                </button>

                <button
                    onClick={onRandom}
                    className="btn-secondary text-sm text-indigo-600 border-indigo-100 bg-indigo-50 hover:bg-indigo-100"
                >
                    Randomize Occupancy
                </button>
            </div>
        </div>
    );
};

export default Controls;
