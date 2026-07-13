import {
  createNewProduct,
  deleteProduct,
  getAllProducts,
  getProduct,
  updateProduct,
} from "@/controllers/product.controller";
import { authenticate } from "@/middleware/authentication.middleware";
import { authorize } from "@/middleware/authorization.middleware";
import validate from "@/middleware/validate.middleware";
import { asyncHandler } from "@/utils/asyncHandler.util";
import {
  createNewProductSchema,
  getAllProductsSchema,
  getProductSchema,
  updateProductSchema,
} from "@/validations/product.validations";
import { Router } from "express";

const productRouter = Router();

productRouter.get(
  "/",
  authenticate,
  authorize("admin"),
  validate(getAllProductsSchema),
  asyncHandler(getAllProducts),
);

productRouter.post(
  "/",
  authenticate,
  authorize("admin"),
  validate(createNewProductSchema),
  asyncHandler(createNewProduct),
);

productRouter.get(
  "/:id",
  authenticate,
  authorize("admin"),
  validate(getProductSchema),
  asyncHandler(getProduct),
);

productRouter.patch(
  "/:id",
  authenticate,
  authorize("admin"),
  validate(updateProductSchema),
  asyncHandler(updateProduct),
);

productRouter.delete(
  "/:id",
  authenticate,
  authorize("admin"),
  validate(getProductSchema),
  asyncHandler(deleteProduct),
);

export default productRouter;
