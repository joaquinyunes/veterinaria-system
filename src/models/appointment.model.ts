import { Schema, model, Document } from "mongoose";

export interface IAppointment extends Document {
  client: Schema.Types.ObjectId;
  Mascota: Schema.Types.ObjectId; // ⚠️ Nota la mayúscula, así lo tienes tú
  veterinarianId?: Schema.Types.ObjectId; // ✅ AGREGADO
  date: Date;
  reason: string;
  notes?: string;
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
      ref: "Mascota",
      required: true,
    },
    // 👇 AGREGAMOS ESTO PARA PODER ASIGNAR TURNOS A VETS
    veterinarianId: {
      type: Schema.Types.ObjectId,
      ref: "Usuario",
      required: false,
    },
    date: { type: Date, required: true },
    reason: { type: String, required: true, trim: true },
    notes: { type: String, trim: true },
    status: {
      type: String,
      enum: ["pending", "confirmed", "cancelled", "completed"],
      default: "pending",
    },
  },
  { timestamps: true }
);

export default model<IAppointment>("Appointment", appointmentSchema);
