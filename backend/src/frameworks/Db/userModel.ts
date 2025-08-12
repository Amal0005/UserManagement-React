import mongoose, { Schema } from "mongoose";
import type { User } from "../../domain/entities/User";

const UserSchema = new Schema<User>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, index: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["user", "admin"], default: "user" },  },
  { timestamps: true }
);

export const UserModel = mongoose.model<User>("User", UserSchema);
