import { Schema, model, Document } from "mongoose";

export interface IMedication extends Document {
  pet: Schema.Types.ObjectId;
  name: string;
  dosage: string;
  frequency: number;
  nextDose: Date;
  active: boolean;
}

const medicationSchema = new Schema<IMedication>(
  {
    pet: { type: Schema.Types.ObjectId, ref: "Mascota", required: true },
    name: { type: String, required: true },
    dosage: { type: String, required: true },
    frequency: { type: Number, required: true },
    nextDose: { type: Date, required: true },
    active: { type: Boolean, default: true },
  },
  {
    timestamps: true,
  }
);

export default model<IMedication>("Medication", medicationSchema);
