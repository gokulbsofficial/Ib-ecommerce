import express from "express";

import { userController } from "../controller/index.js";

const router = express.Router();

router.route("/").get(userController.getAllUsers).post(userController.addUser);
router
  .route("/:uid")
  .get(userController.getSingleUserId)
  .patch(userController.editUser)
  .delete(userController.deleteUserById);
router.route("/all").get(userController.deleteUsers);

export default router;
