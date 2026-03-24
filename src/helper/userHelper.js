import { User } from "../models/index.js";
import { ThrowError } from "../classes/index.js";
import { isValidObjectId } from "mongoose";
import config from "../config/default.js";

const { NODE_ENV } = config.SERVER;

/**
 * Get a entire users with pagination
 */
export const getAllUsers = (page, limit) => {
  return new Promise(async (resolve, reject) => {
    try {
      if (
        (page && !isNaN(parseInt(page))) ||
        (limit && !isNaN(parseInt(limit)))
      ) {
        throw new ThrowError("Invalid page or limit", 400);
      }

      const PAGE = parseInt(page) || 1;
      const LIMIT = parseInt(limit) || 10;

      const users = await User.find({})
        .limit(LIMIT * 1)
        .skip((PAGE - 1) * LIMIT)
        .sort({ createdAt: -1 });

      return resolve({
        message: "Users fetched",
        result: users,
      });
    } catch (error) {
      reject({
        message: error.message || "User fetch failed",
        statusCode: error.statusCode || 500,
      });
    }
  });
};

/**
 * Get a single user
 */
export const getUserById = (userId) => {
  return new Promise(async (resolve, reject) => {
    try {
      if (!userId || !isValidObjectId(userId)) {
        throw new ThrowError("Invalid user id", 400);
      }

      const user = await User.findById(userId);

      if (!user) {
        throw new ThrowError("Invalid user id", 400);
      }

      return resolve({
        message: "Users fetched",
        result: user,
      });
    } catch (error) {
      reject({
        message: error.message || "User fetch failed",
        statusCode: error.statusCode || 500,
      });
    }
  });
};

/**
 * Get a single user
 */
export const addUser = (name, email) => {
  return new Promise(async (resolve, reject) => {
    try {
      if (!name || !email) {
        throw new ThrowError("Provide valid name and email", 400);
      }

      const user = await User.create({
        name,
        email,
      });

      return resolve({
        message: "User created succesfully",
        result: user,
      });
    } catch (error) {
      reject({
        message: error.message || "User fetch failed",
      });
    }
  });
};

/**
 * Get a single user by id
 */
export const editUserById = (userId, data) => {
  return new Promise(async (resolve, reject) => {
    try {
      if (!userId || !isValidObjectId(userId) || !data) {
        throw new ThrowError(
          !data ? "Please provide name and email" : "Provide valid id",
        );
      }

      const user = await User.findById(userId);

      if (data.name) {
        user.name = data.name;
      }

      if (data.email && user.email != data.email) {
        const isEmailExist = await User.findOne({
          email: data.email,
        });

        if (isEmailExist) {
          throw new ThrowError("Email not available to edit");
        }
      }

      if (data.email) {
        user.email = data.email;
      }

      const nuser = await user.save();

      return resolve({
        message: "User edited succesfully",
        result: nuser,
      });
    } catch (error) {
      reject({
        message: error.message || "User fetch failed",
      });
    }
  });
};

/**
 * Delete a single user
 */
export const deleteUserById = (userId) => {
  return new Promise(async (resolve, reject) => {
    try {
      if (!userId || !isValidObjectId(userId)) {
        throw new ThrowError("Invalid user id", 400);
      }

      const user = await User.findById(userId);

      if (!user) {
        throw new ThrowError("Invalid user id", 400);
      }

      await User.deleteOne({
        _id: user._id,
      });

      return resolve({
        message: "User deleted successfully",
        result: user,
      });
    } catch (error) {
      reject({
        message: error.message || "User fetch failed",
        statusCode: error.statusCode || 500,
      });
    }
  });
};

/**
 * Delete a all user
 */
export const deleteAllUsers = () => {
  return new Promise(async (resolve, reject) => {
    try {
      if (NODE_ENV !== "development") {
        throw new ThrowError(
          "This proccess only done in development mode",
          400,
        );
      }

      await User.deleteMany();

      return resolve({
        message: "Users deleted successfully",
      });
    } catch (error) {
      reject({
        message: error.message || "User fetch failed",
        statusCode: error.statusCode || 500,
      });
    }
  });
};
