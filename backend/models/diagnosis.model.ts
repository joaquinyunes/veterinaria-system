import { Schema, model, Document, Types } from "mongoose";

export interface IDiagnosis extends Document {
  pet: Types.ObjectId;
  appointment?: Types.ObjectId;
  vetName: string;
  date: Date;
  weight: number;
  symptoms: string;
  diagnosis: string;
  treatmentNotes: string;
}

const diagnosisSchema = new Schema<IDiagnosis>(
  {
    pet: { type: Schema.Types.ObjectId, ref: "Mascota", required: true },
    appointment: { type: Schema.Types.ObjectId, ref: "Appointment" },
    vetName: { type: String, required: true },
    date: { type: Date, default: Date.now },
    weight: { type: Number, required: true },
    symptoms: { type: String, required: true },
    diagnosis: { type: String, required: true },
    treatmentNotes: { type: String, required: true },
  },
  { timestamps: true }
);

export default model<IDiagnosis>("Diagnosis", diagnosisSchema);
