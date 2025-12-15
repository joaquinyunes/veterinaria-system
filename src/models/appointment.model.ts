import { Schema, model, Document } from "mongoose";

export interface IAppointment extends Document {
  client: Schema.Types.ObjectId; // El dueno (usuario)
  Mascota: Schema.Types.ObjectId; //mascota
  date: Date; // date
  reason: string; // motivo
  notes?: string; // notas adicionales
  status: "pending" | "confirmed" | "cancelled" | "completed";
}

const appointmentSchema = new Schema<IAppointment>(
  {
    client: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    Mascota: {
      type: Schema.Types.ObjectId,
      ref: "Mascota", //aca depende como naza llamae a su pet
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    reason: {
      type: String,
      required: true,
      trim: true,
    },
    notes: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: ["pending", "confirmed", "cancelled", "completed"],
      default: "pending",
    },
  },
  {
    timestamps: true,
  }
);

export default model<IAppointment>("Appointment", appointmentSchema);
