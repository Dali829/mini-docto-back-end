import express from "express";
import { getAllProsWithCrenaux } from "../controllers/user.js";

const router = express.Router();


router.get("/pros", getAllProsWithCrenaux);

export default router;
