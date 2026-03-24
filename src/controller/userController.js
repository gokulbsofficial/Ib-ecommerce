import { userHelper } from "../helper/index.js";

/**
 * Get all users 
 * @param {*} req 
 * @param {*} res 
 */
export const getAllUsers = (req, res) => {
  userHelper
    .getAllUsers(req.query.page, req.query.limit)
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
 * Get Single user by id
 * @param {*} req 
 * @param {*} res 
 */
export const getSingleUserId = (req, res) => {
  userHelper
    .getUserById(req.params.uid)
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

export const addUser = (req, res) => {
  userHelper
    .addUser(req.body.name, req.body.email)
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

export const editUser = (req, res) => {
  userHelper
    .editUserById(req.params.uid, req.body)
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
 * Delete Single user by id
 * @param {*} req 
 * @param {*} res 
 */
export const deleteUserById = (req, res) => {
  userHelper
    .deleteUserById(req.params.uid)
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
 * Delete all users
 * @param {*} req 
 * @param {*} res 
 */
export const deleteUsers = (req, res) => {
  userHelper
    .deleteAllUsers()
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
