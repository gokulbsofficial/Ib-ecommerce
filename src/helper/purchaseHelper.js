import { Product, Purchase, User } from "../models/index.js";
import { ThrowError } from "../classes/index.js";
import { isValidObjectId } from "mongoose";
import config from "../config/default.js";

const { NODE_ENV } = config.SERVER;

/**
 * Get a entire purchases with pagination
 */
export const getAllPurchases = (page, limit) => {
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

      const purchases = await Purchase.find()
        .limit(LIMIT * 1)
        .skip((PAGE - 1) * LIMIT)
        .sort({ createdAt: -1 })
        .populate("user")
        .populate("product");

      return resolve({
        message: "Purchases fetched",
        result: purchases,
      });
    } catch (error) {
      reject({
        message: error.message || "Purchase fetch failed",
        statusCode: error.statusCode || 500,
      });
    }
  });
};

/**
 * Get a entire purchases by product id
 */
export const getAllPurchasesByProductId = (productId, page, limit) => {
  return new Promise(async (resolve, reject) => {
    try {
      if (!productId || !isValidObjectId(productId)) {
        throw new ThrowError("Invalid product id", 400);
      }

      const PAGE = parseInt(page) || 1;
      const LIMIT = parseInt(limit) || 10;

      const purchases = await Purchase.find({
        product: productId,
      })
        .limit(LIMIT * 1)
        .skip((PAGE - 1) * LIMIT)
        .sort({ createdAt: -1 })
        .populate("user")
        .populate("product");

      return resolve({
        message: "Purchases fetched",
        result: purchases,
      });
    } catch (error) {
      reject({
        message: error.message || "Purchase fetch failed",
        statusCode: error.statusCode || 500,
      });
    }
  });
};

/**
 * Get a entire purchases by user id
 */
export const getAllPurchasesByUserId = (userId, page, limit) => {
  return new Promise(async (resolve, reject) => {
    try {
      if (!userId || !isValidObjectId(userId)) {
        throw new ThrowError("Invalid user id", 400);
      }

      const PAGE = parseInt(page) || 1;
      const LIMIT = parseInt(limit) || 10;

      const purchases = await Purchase.find({
        user: userId,
      })
        .limit(LIMIT * 1)
        .skip((PAGE - 1) * LIMIT)
        .sort({ createdAt: -1 })
        .populate("user")
        .populate("product");

      return resolve({
        message: "Purchases fetched",
        result: purchases,
      });
    } catch (error) {
      reject({
        message: error.message || "Purchase fetch failed",
        statusCode: error.statusCode || 500,
      });
    }
  });
};

/**
 * Get a single purchase
 */
export const getPurchaseById = (purchaseId) => {
  return new Promise(async (resolve, reject) => {
    try {
      if (!purchaseId || !isValidObjectId(purchaseId)) {
        throw new ThrowError("Invalid purchase id", 400);
      }

      const purchase = await Purchase.findById(purchaseId)
        .populate("user")
        .populate("product");

      if (!purchase) {
        throw new ThrowError("Invalid purchase id", 400);
      }

      return resolve({
        message: "Purchases fetched",
        result: purchase,
      });
    } catch (error) {
      reject({
        message: error.message || "Purchase fetch failed",
        statusCode: error.statusCode || 500,
      });
    }
  });
};

/**
 * Get a single purchase
 */
export const addPurchase = (productId, userId, quantity) => {
  return new Promise(async (resolve, reject) => {
    console.log("hii");

    try {
      if (
        !productId ||
        !isValidObjectId(productId) ||
        !userId ||
        !isValidObjectId(userId) ||
        !quantity ||
        isNaN(quantity)
      ) {
        throw new ThrowError("Provide valid productId, userId & quantity", 400);
      }

      const user = await User.findById(userId);

      if (!user) {
        throw new ThrowError("Invalid user id", 400);
      }

      const product = await Product.findById(productId);

      if (!product) {
        throw new ThrowError("Invalid product id", 400);
      }

      if (product.totalStocks < quantity) {
        throw new ThrowError("Stock out", 400);
      }

      const purchase = await new Purchase({
        user: user._id,
        product: product._id,
        quantity,
        totalAmount: quantity * product.price,
      });

      const npurchase = await (
        await (await purchase.save()).populate("product")
      ).populate("user");

      product.purchaseCount = product.purchaseCount + quantity;
      await product.save();

      return resolve({
        message: "Purchase created succesfully",
        result: npurchase,
      });
    } catch (error) {
      reject({
        message: error.message || "Purchase fetch failed",
      });
    }
  });
};

/**
 * Get a single purchase by id
 */
export const editPurchaseById = (purchaseId, data) => {
  return new Promise(async (resolve, reject) => {
    try {
      if (!purchaseId || !isValidObjectId(purchaseId) || !data) {
        throw new ThrowError(
          !data ? "Please provide name and email" : "Provide valid id",
        );
      }

      const purchase = await Purchase.findById(purchaseId);

      if (data.product && isValidObjectId(data.product) && data.product.toString() != purchase.product.toString()) {
        const product = await Product.findById(productId);

        if (!product) {
          throw new ThrowError("Invalid product id", 400);
        }

        purchase.product = product;
      }


        if (data.user && isValidObjectId(data.user) && data.user.toString() != purchase.user.toString()) {
        const user = await User.findById(userId);

        if (!user) {
          throw new ThrowError("Invalid user id", 400);
        }

        purchase.user = user;
      }

      await purchase.save();

      return resolve({
        message: "Purchase edited succesfully",
        result: purchase,
      });
    } catch (error) {
      reject({
        message: error.message || "Purchase fetch failed",
      });
    }
  });
};

/**
 * Delete a single purchase
 */
export const deletePurchaseById = (purchaseId) => {
  return new Promise(async (resolve, reject) => {
    try {
      if (!productId || !isValidObjectId(productId)) {
        throw new ThrowError("Invalid product id", 400);
      }

      const purchase = await Purchase.findById(purchaseId);

      if (!purchase) {
        throw new ThrowError("Invalid purchase id", 400);
      }

      await Purchase.deleteOne({
        _id: purchase._id,
      });

      return resolve({
        message: "Purchase deleted successfully",
        result: purchase,
      });
    } catch (error) {
      reject({
        message: error.message || "Purchase fetch failed",
        statusCode: error.statusCode || 500,
      });
    }
  });
};

/**
 * Delete a all product
 */
export const deleteAllPurchases = () => {
  return new Promise(async (resolve, reject) => {
    try {
      if (NODE_ENV !== "development") {
        throw new ThrowError(
          "This proccess only done in development mode",
          400,
        );
      }

      await Purchase.deleteMany();

      return resolve({
        message: "Purchases deleted successfully",
      });
    } catch (error) {
      reject({
        message: error.message || "Purchase fetch failed",
        statusCode: error.statusCode || 500,
      });
    }
  });
};
