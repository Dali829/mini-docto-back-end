import mongoose from "mongoose";

const CrenauSchema = new mongoose.Schema(
  {
    proId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", 
      required: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    dateDebut: {
      type: Date,
      required: true,
    },
    dateFin: {
      type: Date,
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Crenau", CrenauSchema);
