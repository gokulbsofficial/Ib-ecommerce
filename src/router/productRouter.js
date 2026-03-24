import express from "express";
import { productController } from "../controller/index.js";

const router = express.Router();

router.route("/").get(productController.getAllProducts).post(productController.addProduct);
router
  .route("/:pid")
  .get(productController.getSingleProductId)
  .patch(productController.editProduct)
  .delete(productController.deleteProductById);
router.route("/all").get(productController.deleteProducts);

export default router;
