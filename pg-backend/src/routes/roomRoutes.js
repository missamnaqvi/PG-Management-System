import express from "express";
import {
  createRoom,
  getAllRooms,
  assignResidentToRoom,
  deactivateRoom,
} from "../controllers/roomController.js";

const router = express.Router();

router.post("/rooms", createRoom);
router.get("/rooms", getAllRooms);
router.put("/rooms/assign/:roomId", assignResidentToRoom);
router.delete("/rooms/:roomId", deactivateRoom);

export default router;
