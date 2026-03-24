import { purchaseHelper } from "../helper/index.js";

/**
 * Get all purchases 
 * @param {*} req 
 * @param {*} res 
 */
export const getAllPurchases = (req, res) => {
  purchaseHelper
    .getAllPurchases(req.query.page, req.query.limit)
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
 * Get all purchases by product id 
 * @param {*} req 
 * @param {*} res 
 */
export const getAllPurchasesByProductId = (req, res) => {
  purchaseHelper
    .getAllPurchasesByProductId(req.params.pid, req.query.page, req.query.limit)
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
 * Get all purchases by user id 
 * @param {*} req 
 * @param {*} res 
 */
export const getAllPurchasesByUserId = (req, res) => {
  purchaseHelper
    .getAllPurchasesByUserId(req.params.uid, req.query.page, req.query.limit)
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
 * Get Single purchase by id
 * @param {*} req 
 * @param {*} res 
 */
export const getSinglePurchaseId = (req, res) => {
  purchaseHelper
    .getPurchaseById(req.params.pid)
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

export const addPurchase = (req, res) => {
  purchaseHelper
    .addPurchase(req.params.pid, req.params.uid, req.body.quantity)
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

export const editPurchase = (req, res) => {
  purchaseHelper
    .editPurchaseById(req.params.pid, req.body)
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
 * Delete Single purchase by id
 * @param {*} req 
 * @param {*} res 
 */
export const deletePurchaseById = (req, res) => {
  purchaseHelper
    .deletePurchaseById(req.params.pid)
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
 * Delete Single purchase by id
 * @param {*} req 
 * @param {*} res 
 */
export const deletePurchases = (req, res) => {
  purchaseHelper
    .deleteAllPurchases()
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
