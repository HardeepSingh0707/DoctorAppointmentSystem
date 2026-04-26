import express from "express";
import {
  createAppointment,
  getAppointments,
  getSingleAppointment,
  updateAppointment,
  deleteAppointment
} from "../controllers/appointment.js";

import { validateAppointment } from "../middleware/appointmentValidation.js";
// import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", validateAppointment, createAppointment);

router.get("/", getAppointments);
router.get("/:id", getSingleAppointment);

router.put("/:id", updateAppointment);
router.delete("/:id", deleteAppointment);

export default router;