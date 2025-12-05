import mongoose from "mongoose";

const AppointmentSchema = new mongoose.Schema(
  {
    creneauId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Crenau",
      required: true,
    },
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    statut: {
      type: String,
      default:"en cours"
    },
    proId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    dateReservation: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Appointment", AppointmentSchema);
