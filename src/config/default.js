import dotenv from "dotenv";

dotenv.config();

const NODE_ENV = process.env.NODE_ENV || "development"
const SERVER_PORT = process.env.SERVER_PORT || 5000;

const SERVER = {
    NODE_ENV,
    SERVER_PORT
}

const MONGO_URI = process.env.MONGODB_URI || undefined;

const MONGODB = {
  MONGO_URI,
};

const USERS = "users";
const PRODUCTS = "products";
const PURCHASES = "purchases";

const MONGO_COLLECTIONS =  {
    USERS,
    PRODUCTS,
    PURCHASES
}

const config = {
    SERVER,
    MONGODB,
    MONGO_COLLECTIONS
}

export default config;