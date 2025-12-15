import { Schema, model, Document } from "mongoose";

export interface IWeight extends Document {
  pet: Schema.Types.ObjectId;
  weight: number;
  date: Date;
}

const weightSchema = new Schema<IWeight>({
  pet: { type: Schema.Types.ObjectId, ref: "Mascota", required: true },
  weight: { type: Number, required: true },
  date: { type: Date, default: Date.now },
});

export default model<IWeight>("Weight", weightSchema);
