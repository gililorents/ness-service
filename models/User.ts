// src/models/User.ts
import { Schema, model, Document } from 'mongoose';

// 1. ממשק TypeScript עבור המשתמש
export interface IUser extends Document {
  username: string;
  email: string;
  password: string;
  createdAt: Date;
}

// 2. יצירת ה-Schema
const userSchema = new Schema<IUser>({

  username: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});


// 3. יצירת ה-Model
const User = model<IUser>('User', userSchema);

export default User;
