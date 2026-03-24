import express from "express";

import userRouter from "./userRouter.js";
import productRouter from "./productRouter.js";
import purchaseRouter from "./purchaseRouter.js";

const router = express.Router();

router.use("/user", userRouter)
router.use("/product", productRouter)
router.use("/purchase", purchaseRouter)

export default router;