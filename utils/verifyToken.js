import jwt from "jsonwebtoken";
import { createError } from "../utils/errors.js";

// Vérifier si token existe
export const verifyToken = (req, res, next) => {
  const token = req.cookies.token; 

  if (!token) {
    return next(createError(401, "Authentification requise"));
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return next(createError(403, "Token invalide"));

    req.user = user; 
    next();
  });
};

// Vérifier si l'utilisateur connecté est le même que celui dans l'URL
export const verifyUser = (req, res, next) => {
  verifyToken(req, res, () => {
    if (req.user.id === req.params.id || req.user.role === "pro") {
      next();
    } else {
      return next(createError(403, "Accès non autorisé"));
    }
  });
};

// Vérifier si c'est un professionnel (pro)
export const verifyPro = (req, res, next) => {
  verifyToken(req, res, () => {
    if (req.user.role === "pro") {
      next();
    } else {
      return next(createError(403, "Réservé aux professionnels"));
    }
  });
};

// Vérifier si c'est un patient (user)
export const verifyPatient = (req, res, next) => {
  verifyToken(req, res, () => {
    if (req.user.role === "user") {
      next();
    } else {
      return next(createError(403, "Réservé aux utilisateurs patients"));
    }
  });
};
