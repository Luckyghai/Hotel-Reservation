# Hotel Room Reservation System - Solution

## Problem Statement
Design a room reservation system for a hotel with 10 floors (97 rooms) that optimizes booking based on travel time.
- **Priority 1**: Book rooms on the same floor.
- **Priority 2**: Minimize horizontal and vertical travel time.

## Algorithm Approach
The core logic is implemented in `src/utils/bookingLogic.js`.

### 1. Data Structure
Rooms are represented as objects:
```javascript
{
  floor: number, // 1-10
  roomNumber: number, // e.g., 101, 205
  roomIndex: number, // 0-based distance from lift
  isBooked: boolean
}
```

### 2. Allocation Strategy
The `findOptimalBooking(rooms, n)` function works in two phases:

**Phase 1: Best Single Floor (Priority 1)**
- Iterates through all floors (1 to 10).
- Checks if a floor has at least `n` available rooms.
- If yes, calculates the **Span** (Distance between the first and last room in the available set).
- Selects the floor with the **minimum span**.
- **Time Complexity**: O(F * R), where F is floors (10) and R is rooms per floor (10). Constant time O(1) given fixed inputs.

**Phase 2: Minimal Travel Cost (Priority 2)**
- If no single floor can accommodate the request, we gather all available rooms.
- We evaluate combinations of rooms to minimize total travel time.
- **Travel Cost Metric**:
    - Horizontal: 1 minute per room.
    - Vertical: 2 minutes per floor.
- The algorithm prioritizes combining rooms on adjacent floors to minimize vertical travel time (e.g., Rooms on Floor 1 + Floor 2).

## Tech Stack
- **Frontend**: React (Vite)
- **Styling**: Tailwind CSS (Modern, Responsive)
- **Design**: Glassmorphism & Card-based layout

## How to Run
1. Unzip the code.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open the localhost URL.
