import express from "express";
import { purchaseController } from "../controller/index.js";

const router = express.Router();

router.route("/").get(purchaseController.getAllPurchases);
router.route("/product/:pid").get(purchaseController.getAllPurchasesByProductId);
router.route("/user/:uid").get(purchaseController.getAllPurchasesByUserId);
router.route("/product/:pid/user/:uid").post(purchaseController.addPurchase);
router
  .route("/:pid")
  .get(purchaseController.getSinglePurchaseId)
  .patch(purchaseController.editPurchase)
  .delete(purchaseController.deletePurchaseById);
router.route("/all").get(purchaseController.deletePurchases);

export default router;
