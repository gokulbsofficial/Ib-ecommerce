import mongoose, { Schema, Types } from "mongoose";
import config from "../config/default.js";

const { PURCHASES, PRODUCTS, USERS } = config.MONGO_COLLECTIONS;

const purchaseSchema = new Schema(
  {
    product: {
      type: Types.ObjectId,
      required: true,
      ref: PRODUCTS
    },
    user: {
      type: Types.ObjectId,
      required: true,
      ref: USERS
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
    totalAmount: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

const Purchase = mongoose.model(PURCHASES, purchaseSchema);

export default Purchase;
