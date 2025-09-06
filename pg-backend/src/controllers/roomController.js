import Room from "../models/roomSchema.js";

// Create Room
export const createRoom = async (req, res) => {
  try {
    const { roomNumber, capacity, rent } = req.body;
    const room = await Room.create({ roomNumber, capacity, rent });
    res.status(201).json({ message: "Room created", room });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Rooms
export const getAllRooms = async (req, res) => {
  const rooms = await Room.find({ isActive: true });
  res.json(rooms);
};

// Assign Resident to Room
export const assignResidentToRoom = async (req, res) => {
  const { roomId } = req.params;
  const room = await Room.findById(roomId);

  if (!room || !room.isActive) {
    return res.status(404).json({ message: "Room not found or inactive" });
  }

  if (room.occupied >= room.capacity) {
    return res.status(400).json({ message: "Room is full" });
  }

  room.occupied += 1;
  await room.save();

  res.json({ message: "Resident assigned", room });
};

// Soft Delete Room
export const deactivateRoom = async (req, res) => {
  const { roomId } = req.params;
  await Room.findByIdAndUpdate(roomId, { isActive: false });
  res.json({ message: "Room deactivated" });
};
