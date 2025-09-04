import mongoose, { Schema, Document } from "mongoose";

export interface IMessage extends Document {
  senderId: mongoose.Types.ObjectId;
  text: string;
  time: Date;
}

const MessageSchema: Schema = new Schema({
  senderId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  text: { type: String, required: true }, // פה נשמור את ההודעה המוצפנת
  time: { type: Date, default: Date.now },
});

export default mongoose.model<IMessage>("Message", MessageSchema);
