import mongoose from "mongoose";
import config from "./default.js";

const { MONGO_URI } = config.MONGODB;

const connection = async () => {
  try {
    if (!MONGO_URI) {
      throw Error("Provide a Mongo uri");
    }

    const conn = await mongoose.connect(MONGO_URI);

    console.log(`Mongo db connected`);
  } catch (error) {
    console.log("Connection error", error);
    process.exit(1);
  }
};

export default connection;
