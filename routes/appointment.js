import express from "express";
import {
  createAppointment,
  updateAppointment,
  deleteAppointment,
  getMyAppointments,
  getAppointmentsForPro,
  cancelByClient,
} from "../controllers/appointment.js";

import { verifyToken, verifyPatient, verifyPro } from "../utils/verifyToken.js";

const router = express.Router();

// Patient routes
router.post("/", verifyToken, verifyPatient, createAppointment);
router.put("/:id", verifyToken, verifyPatient, updateAppointment);
router.delete("/:id", verifyToken, verifyPatient, deleteAppointment);
router.get("/my", verifyToken, verifyPatient, getMyAppointments);
router.patch("/cancel/:appointmentId", verifyToken, cancelByClient);


// Pro routes
router.get("/pro", verifyToken, verifyPro, getAppointmentsForPro);

export default router;
