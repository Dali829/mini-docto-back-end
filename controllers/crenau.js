import Element from "../models/crenau.js";
import Appointment from "../models/appointment.js"; 

// Créer un créneau (pro uniquement)
export const createElement = async (req, res, next) => {
  try {
    const newElement = new Element({
      ...req.body,
      proId: req.user.id, 
    });

    const savedElement = await newElement.save();
    res.status(201).json(savedElement);
  } catch (err) {
    next(err);
  }
};

// Mettre à jour un créneau (pro uniquement, propriétaire)
export const updateElement = async (req, res, next) => {
  try {
    const element = await Element.findById(req.params.id);
    if (!element) return res.status(404).json({ message: "Crenau non trouvé" });

    // Vérifier si le pro est le propriétaire
    if (element.proId.toString() !== req.user.id) {
      return res.status(403).json({ message: "Accès non autorisé" });
    }

    const updatedElement = await Element.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );

    res.status(200).json(updatedElement);
  } catch (err) {
    next(err);
  }
};

// Récupérer un créneau par ID
export const getElement = async (req, res, next) => {
  try {
    const element = await Element.findById(req.params.id);
    if (!element) return res.status(404).json({ message: "Crenau non trouvé" });

    res.status(200).json(element);
  } catch (err) {
    next(err);
  }
};

// Supprimer un créneau (pro uniquement, propriétaire)
export const deleteElement = async (req, res, next) => {
  try {
    const element = await Element.findById(req.params.id);
    if (!element) return res.status(404).json({ message: "Crenau non trouvé" });

    // Vérifier si le pro est le propriétaire
    if (element.proId.toString() !== req.user.id) {
      return res.status(403).json({ message: "Accès non autorisé" });
    }

    // Vérifier si des rendez-vous existent pour ce créneau
    const hasAppointments = await Appointment.exists({ creneauId: element._id });
    if (hasAppointments) {
      return res.status(400).json({
        message: "Impossible de supprimer : ce créneau a des rendez-vous réservés",
      });
    }

    await element.deleteOne();
    res.status(200).json({ message: "Crenau supprimé avec succès" });
  } catch (err) {
    next(err);
  }
};

// Récupérer tous les créneaux
export const getAllElement = async (req, res, next) => {
  try {
    const elements = await Element.find().populate("proId", "nom prenom email role");
    res.status(200).json(elements);
  } catch (err) {
    next(err);
  }
};

// Récupérer les créneaux du pro connecté
export const getAllElementPro = async (req, res, next) => {
  try {
    // Si req.user existe, on renvoie uniquement ses créneaux
    if (req.user) {
      const creneaux = await Element.find({ proId: req.user.id });
      return res.status(200).json(creneaux);
    }

    // Sinon (accès public), on peut renvoyer vide ou tous les créneaux
    const creneaux = await Element.find();
    res.status(200).json(creneaux);
  } catch (err) {
    next(err);
  }
};

