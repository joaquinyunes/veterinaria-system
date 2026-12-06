import { Schema, model, Document, Types } from "mongoose";

export interface INotification extends Document {
  client: Types.ObjectId;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
  isRead: boolean;
  createdAt: Date;
}

const notificationSchema = new Schema<INotification>(
  {
    client: { type: Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    message: { type: String, required: true },
    type: { type: String, default: "info" },
    isRead: { type: Boolean, default: false },
  },
  {
    timestamps: true,
  }
);

export default model<INotification>("Notification", notificationSchema);
