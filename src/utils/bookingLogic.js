
const ROOM_HORIZONTAL_TIME = 1;
const FLOOR_VERTICAL_TIME = 2;

export function calculateTravelTime(r1, r2) {
  if (r1.floor === r2.floor) {
    return Math.abs(r1.roomIndex - r2.roomIndex) * ROOM_HORIZONTAL_TIME;
  }

  const verticalTime = Math.abs(r1.floor - r2.floor) * FLOOR_VERTICAL_TIME;
  const r1ToLift = r1.roomIndex * ROOM_HORIZONTAL_TIME;
  const r2FromLift = r2.roomIndex * ROOM_HORIZONTAL_TIME;
  
  return r1ToLift + verticalTime + r2FromLift;
}

export function sortRooms(rooms) {
  return rooms.sort((a, b) => {
    if (a.floor !== b.floor) return a.floor - b.floor;
    return a.roomIndex - b.roomIndex;
  });
}

export function findOptimalBooking(allRoomsNested, n) {
  let bestSingleFloor = null;
  let minSingleFloorSpan = Infinity;

  // Phase 1: Search Single Floor
  for (let f = 1; f <= 10; f++) {
    const floorRooms = allRoomsNested[f-1] || [];
    const available = floorRooms.filter(r => !r.isBooked);
    
    if (available.length >= n) {
        for (let i = 0; i <= available.length - n; i++) {
            const window = available.slice(i, i + n);
            const span = window[window.length - 1].roomIndex - window[0].roomIndex;
            
            if (span < minSingleFloorSpan) {
                minSingleFloorSpan = span;
                bestSingleFloor = window;
            }
        }
    }
  }

  if (bestSingleFloor) {
    return bestSingleFloor;
  }

  // Phase 2: Multi-Floor Search
  const allAvailable = allRoomsNested.flat().filter(r => !r.isBooked);
  if (allAvailable.length < n) return null;

  let bestMultiSet = null;
  let minMultiCost = Infinity;

  const checkSet = (rooms) => {
    const sorted = sortRooms([...rooms]);
    let cost = 0;
    for(let i=0; i<sorted.length-1; i++) {
        cost += calculateTravelTime(sorted[i], sorted[i+1]);
    }
    
    if (cost < minMultiCost) {
        minMultiCost = cost;
        bestMultiSet = sorted;
    }
  };
  
  const checkWindow = (list) => {
      for (let i = 0; i <= list.length - n; i++) {
           checkSet(list.slice(i, i+n));
      }
  };

  // Check natural order (101, 102... 201...)
  checkWindow(allAvailable);

  // Check vertical logical order
  const verticalSort = [...allAvailable].sort((a,b) => {
      if (a.roomIndex !== b.roomIndex) return a.roomIndex - b.roomIndex;
      return a.floor - b.floor;
  });
  checkWindow(verticalSort);

  return bestMultiSet || allAvailable.slice(0, n);
}

export function generateInitialState() {
    const rooms = [];
    for (let f = 1; f <= 10; f++) {
        const count = f === 10 ? 7 : 10;
        const floorRooms = [];
        for (let i = 0; i < count; i++) {
            floorRooms.push({
                floor: f,
                roomNumber: f * 100 + (i + 1),
                roomIndex: i,
                isBooked: false
            });
        }
        rooms.push(floorRooms);
    }
    return rooms;
}
