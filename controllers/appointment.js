import Appointment from "../models/appointment.js";
import Crenau from "../models/crenau.js";

// Créer un rendez-vous (patient uniquement)
export const createAppointment = async (req, res, next) => {
  try {
    const { creneauId } = req.body;

    const creneau = await Crenau.findById(creneauId);
    if (!creneau) return res.status(404).json({ message: "Créneau non trouvé" });

    const newAppointment = new Appointment({
      creneauId,
      patientId: req.user.id,
      proId: creneau.proId,
    });

    const savedAppointment = await newAppointment.save();
    res.status(201).json(savedAppointment);
  } catch (err) {
    next(err);
  }
};

// Modifier un rendez-vous (patient uniquement, propriétaire)
export const updateAppointment = async (req, res, next) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) return res.status(404).json({ message: "Rendez-vous non trouvé" });

    if (appointment.patientId.toString() !== req.user.id) {
      return res.status(403).json({ message: "Accès non autorisé" });
    }

    const updatedAppointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );

    res.status(200).json(updatedAppointment);
  } catch (err) {
    next(err);
  }
};

// Supprimer un rendez-vous (patient uniquement, propriétaire)
export const deleteAppointment = async (req, res, next) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) return res.status(404).json({ message: "Rendez-vous non trouvé" });

    if (appointment.patientId.toString() !== req.user.id) {
      return res.status(403).json({ message: "Accès non autorisé" });
    }

    await appointment.deleteOne();
    res.status(200).json({ message: "Rendez-vous annulé avec succès" });
  } catch (err) {
    next(err);
  }
};

export const getMyAppointments = async (req, res, next) => {
  try {
    const appointments = await Appointment.find({ patientId: req.user.id })
      .populate("creneauId", "description  dateDebut dateFin")
      .populate("proId", "nom prenom email");
    res.status(200).json(appointments);
  } catch (err) {
    next(err);
  }
};

// Liste des rendez-vous pour un pro
export const getAppointmentsForPro = async (req, res, next) => {
  try {
    const appointments = await Appointment.find({ proId: req.user.id })
      .populate("creneauId", "description dateDebut dateFin")
      .populate("patientId", "nom prenom email");
    res.status(200).json(appointments);  
  } catch (err) {
    next(err);
  }
};

// annulation par client
export const cancelByClient = async (req, res) => {
  try {
    const { appointmentId } = req.params; 
    const patientId = req.user.id; 

    const appointment = await Appointment.findOne({ _id: appointmentId, patientId });

    if (!appointment) {
      return res.status(404).json({ message: "Rendez-vous introuvable ou non autorisé" });
    }

    appointment.statut = "annuler par client";
    await appointment.save();

    return res.status(200).json({ message: "Rendez-vous annulé par le client", appointment });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Erreur serveur" });
  }
};

