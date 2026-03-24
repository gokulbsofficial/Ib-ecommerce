import { productHelper } from "../helper/index.js";

/**
 * Get all products
 * @param {*} req
 * @param {*} res
 */
export const getAllProducts = (req, res) => {
  productHelper
    .getAllProducts(req.query.page, req.query.limit)
    .then((response) => {
      res.status(200).json({
        success: true,
        ...response,
      });
    })
    .catch((error) => {
      res.status(error.statusCode || 500).json({
        success: false,
        message: error.message,
      });
    });
};

/**
 * Get Single product by id
 * @param {*} req
 * @param {*} res
 */
export const getSingleProductId = (req, res) => {
  productHelper
    .getProductById(req.params.pid)
    .then((response) => {
      res.status(200).json({
        success: true,
        ...response,
      });
    })
    .catch((error) => {
      res.status(error.statusCode || 500).json({
        success: false,
        message: error.message,
      });
    });
};

export const addProduct = (req, res) => {
  productHelper
    .addProduct(
      req.body.name,
      req.body.description,
      req.body.price,
      req.body.discount,
      req.body.totalStocks,
    )
    .then((response) => {
      res.status(200).json({
        success: true,
        ...response,
      });
    })
    .catch((error) => {
      res.status(error.statusCode || 500).json({
        success: false,
        message: error.message,
      });
    });
};

export const editProduct = (req, res) => {
  productHelper
    .editProductById(req.params.pid, req.body)
    .then((response) => {
      res.status(200).json({
        success: true,
        ...response,
      });
    })
    .catch((error) => {
      res.status(error.statusCode || 500).json({
        success: false,
        message: error.message,
      });
    });
};

/**
 * Delete Single product by id
 * @param {*} req
 * @param {*} res
 */
export const deleteProductById = (req, res) => {
  productHelper
    .deleteProductById(req.params.pid)
    .then((response) => {
      res.status(200).json({
        success: true,
        ...response,
      });
    })
    .catch((error) => {
      res.status(error.statusCode || 500).json({
        success: false,
        message: error.message,
      });
    });
};

/**
 * Delete all product
 * @param {*} req
 * @param {*} res
 */
export const deleteProducts = (req, res) => {
  productHelper
    .deleteAllProducts()
    .then((response) => {
      res.status(200).json({
        success: true,
        ...response,
      });
    })
    .catch((error) => {
      res.status(error.statusCode || 500).json({
        success: false,
        message: error.message,
      });
    });
};
