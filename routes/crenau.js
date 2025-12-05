import express from "express";
import {getAllElementPro,
  createElement,
  updateElement,
  getElement,
  deleteElement,
  getAllElement,
} from "../controllers/crenau.js";

import { verifyToken, verifyPro } from "../utils/verifyToken.js";

const router = express.Router();

// Créer un créneau (pro uniquement)
router.post("/", verifyToken, verifyPro, createElement);

// Récupérer tous les créneaux (public)
router.get("/", getAllElement);

router.get("/pro", verifyToken, verifyPro, getAllElementPro);

// Récupérer un créneau par ID (public)
router.get("/:id", getElement);

// Mettre à jour un créneau (pro uniquement)
router.put("/:id", verifyToken, verifyPro, updateElement);

// Supprimer un créneau (pro uniquement, propriétaire, aucun RDV réservé)
router.delete("/:id", verifyToken, verifyPro, deleteElement);

export default router;
