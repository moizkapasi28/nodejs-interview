import { type Request, type Response } from "express";
import {
  createNewProductService,
  deleteProductService,
  getAllProductService,
  getProductService,
  updateProductService,
} from "@/services/product.service";
import { sendSuccess } from "@/utils/response.util";
import {
  CreateNewProductDto,
  DeleteProductDto,
  GetAllProductssDto,
  GetProductDto,
  UpdateProductDto,
} from "@/validations/product.validations";

export const getAllProducts = async (
  req: Request<GetAllProductssDto>,
  res: Response,
) => {
  const { query } = req;

  const products = await getAllProductService(query as GetAllProductssDto);

  return sendSuccess(res, "Products fetched successfully", products, 200);
};

export const createNewProduct = async (
  req: Request<CreateNewProductDto>,
  res: Response,
) => {
  const { body } = req;

  const product = await createNewProductService(body);

  return sendSuccess(res, "Product created successfully", product, 201);
};

export const getProduct = async (
  req: Request<GetProductDto>,
  res: Response,
) => {
  const { params } = req;

  const product = await getProductService(params);

  return sendSuccess(res, "Product fetched successfully", product, 200);
};

export const updateProduct = async (
  req: Request<UpdateProductDto["params"], any, UpdateProductDto["body"]>,
  res: Response,
) => {
  const { body, params } = req;

  const product = await updateProductService(body, params.id);

  return sendSuccess(res, "Product updated successfully", product, 200);
};

export const deleteProduct = async (
  req: Request<DeleteProductDto>,
  res: Response,
) => {
  const { params } = req;

  const product = await deleteProductService(params.id);

  return sendSuccess(res, "Product deleted successfully", product, 200);
};
