import mongoose, { Schema } from "mongoose";
import config from "../config/default.js";

const { PRODUCTS } = config.MONGO_COLLECTIONS;

const productSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
    },
    price: {
      type: Number,
      required: true,
    },
    discount: {
      type: Number,
      default: 0,
    },
    purchaseCount: {
      type: Number,
      default: 0,
    },
    totalStocks: {
      type: Number,
      min: 0,
      required: true,
    }
  },
  {
    timestamps: true,
  },
);

const Product = mongoose.model(PRODUCTS, productSchema);

export default Product;
