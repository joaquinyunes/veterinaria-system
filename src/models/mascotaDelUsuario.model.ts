import { Schema, model } from "mongoose";

const Mascota = new Schema({
    duenio : { type: Schema.Types.ObjectId, ref: "User", required: true },
    nombre: { type: String, required: true },
    especie: { type: String, required: false },
    raza: { type: String, required: true },
    edad: { type: Number, required: true },
    peso: { type: Number, required: true },
    historialMedico: { type: String, required: false },
});

export default model("Mascota", Mascota);
