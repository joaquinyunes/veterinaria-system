import mongoose, { Schema, Document } from "mongoose";

export interface IMedicalEntry extends Document {
  petId: mongoose.Types.ObjectId;
  veterinarianId: mongoose.Types.ObjectId;
  date: Date;
  diagnosis: string;
  treatment: string;
  notes?: string;
  attachments: string[];
  type: "Consulta" | "Vacuna" | "Cirugía" | "Estudio";
}

const MedicalEntrySchema: Schema = new Schema(
  {
    petId: { type: Schema.Types.ObjectId, ref: "Mascota", required: true },
    veterinarianId: {
      type: Schema.Types.ObjectId,
      ref: "Usuario",
      required: true,
    },
    date: { type: Date, default: Date.now },
    diagnosis: { type: String, required: true },
    treatment: { type: String, required: true },
    notes: { type: String },
    attachments: [{ type: String }],
    type: {
      type: String,
      enum: ["Consulta", "Vacuna", "Cirugía", "Estudio"],
      default: "Consulta",
    },
  },
  { timestamps: true }
);

export default mongoose.model<IMedicalEntry>(
  "MedicalEntry",
  MedicalEntrySchema
);
