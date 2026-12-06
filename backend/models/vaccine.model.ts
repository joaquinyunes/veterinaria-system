import { Schema, model, Document } from "mongoose";

export interface IVaccine extends Document {
  name: string;
  manufacturer: string;
  dosesRequired: number;
  description?: string;
  pet: Schema.Types.ObjectId;
  date: Date;
}

const vaccineSchema = new Schema<IVaccine>(
  {
    name: { type: String, required: true, trim: true },
    manufacturer: { type: String, required: true, trim: true },
    dosesRequired: { type: Number, required: true, min: 1 },
    description: { type: String, trim: true },
    pet: {
      type: Schema.Types.ObjectId,
      ref: "Mascota",
      required: true,
    },
    date: { type: Date, required: true },
  },
  {
    timestamps: true,
  }
);

export default model<IVaccine>("Vaccine", vaccineSchema);
