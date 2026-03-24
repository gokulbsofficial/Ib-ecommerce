import mongoose, { Schema } from "mongoose";
import config from "../config/default.js";

const { USERS } = config.MONGO_COLLECTIONS;

const userSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

const User = mongoose.model(USERS, userSchema);

export default User;