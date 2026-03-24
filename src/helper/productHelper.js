import { ThrowError } from "../classes/index.js";
import { isValidObjectId } from "mongoose";
import config from "../config/default.js";
import Product from "../models/Product.js";

const { NODE_ENV } = config.SERVER;

/**
 * Get a entire products with pagination
 */
export const getAllProducts = (page, limit) => {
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

      const products = await Product.find()
        .limit(LIMIT * 1)
        .skip((PAGE - 1) * LIMIT)
        .sort({ createdAt: -1 });

      return resolve({
        message: "Products fetched",
        result: products,
      });
    } catch (error) {
      reject({
        message: error.message || "Product fetch failed",
        statusCode: error.statusCode || 500,
      });
    }
  });
};

/**
 * Get a single product
 */
export const getProductById = (productId) => {
  return new Promise(async (resolve, reject) => {
    try {
      if (!productId || !isValidObjectId(productId)) {
        throw new ThrowError("Invalid product id", 400);
      }

      const product = await Product.findById(productId);

      if (!product) {
        throw new ThrowError("Invalid product id", 400);
      }

      return resolve({
        message: "Products fetched",
        result: product,
      });
    } catch (error) {
      reject({
        message: error.message || "Product fetch failed",
        statusCode: error.statusCode || 500,
      });
    }
  });
};

/**
 * Get a single product
 */
export const addProduct = (name, description, price, discount, totalStocks) => {
  return new Promise(async (resolve, reject) => {
    try {
      if (!name || isNaN(price) || isNaN(totalStocks)) {
        throw new ThrowError("Provide valid name, quanitity", 400);
      }

      const product = await Product.create({
        name,
        description,
        price:
          discount && !isNaN(discount) && discount > 0 && discount <= 100
            ? price - (price * discount) / 100
            : price,
        discount: discount || 0,
        totalStocks,
      });

      return resolve({
        message: "Product created succesfully",
        result: product,
      });
    } catch (error) {
      reject({
        message: error.message || "Product fetch failed",
      });
    }
  });
};

/**
 * Get a single product by id
 */
export const editProductById = (productId, data) => {
  return new Promise(async (resolve, reject) => {
    try {
      if (!productId || !isValidObjectId(productId) || !data) {
        throw new ThrowError(
          !data ? "Please provide name and email" : "Provide valid id",
        );
      }

      const product = await Product.findById(productId);

      if (data.name) {
        product.name = data.name;
      }

      if (data.description) {
        product.description = data.description;
      }

      if (!isNaN(data.discount)) {
        product.discount = data.discount;
      }

      if (!isNaN(newprice) || !isNaN(data.discount)) {
        let newprice = data.price || product.price
        product.price =
          product.discount &&
          !isNaN(product.discount) &&
          product.discount > 0 &&
          product.discount <= 100
            ? newprice - (newprice * product.discount) / 100
            : newprice;
      }

      if (!isNaN(data.totalStocks)) {
        product.totalStocks = data.totalStocks;
      }

      const nproduct = await product.save();

      return resolve({
        message: "Product edited succesfully",
        result: nproduct,
      });
    } catch (error) {
      reject({
        message: error.message || "Product fetch failed",
      });
    }
  });
};

/**
 * Delete a single product
 */
export const deleteProductById = (productId) => {
  return new Promise(async (resolve, reject) => {
    try {
      if (!productId || !isValidObjectId(productId)) {
        throw new ThrowError("Invalid product id", 400);
      }

      const product = await Product.findById(productId);

      if (!product) {
        throw new ThrowError("Invalid product id", 400);
      }

      await Product.deleteOne({
        _id: product._id,
      });

      return resolve({
        message: "Product deleted successfully",
        result: product,
      });
    } catch (error) {
      reject({
        message: error.message || "Product fetch failed",
        statusCode: error.statusCode || 500,
      });
    }
  });
};

/**
 * Delete a all product
 */
export const deleteAllProducts = () => {
  return new Promise(async (resolve, reject) => {
    try {
      if (NODE_ENV !== "development") {
        throw new ThrowError(
          "This proccess only done in development mode",
          400,
        );
      }

      await Product.deleteMany();

      return resolve({
        message: "Products deleted successfully",
      });
    } catch (error) {
      reject({
        message: error.message || "Product fetch failed",
        statusCode: error.statusCode || 500,
      });
    }
  });
};
