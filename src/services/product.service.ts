import { ProductModel } from "@/models/product.model";
import { ApiError } from "@/utils/apiError.util";
import {
  CreateNewProductDto,
  GetAllProductssDto,
  GetProductDto,
  UpdateProductDto,
} from "@/validations/product.validations";

export const getAllProductService = async (query: GetAllProductssDto) => {
  const { page, limit } = query;

  const products = await ProductModel.find({})
    .limit(Number(limit))
    .skip(Number(page))
    .exec();

  return products;
};

export const createNewProductService = async (payload: CreateNewProductDto) => {
  const { name, description, price } = payload;

  const product = await ProductModel.create({ name, description, price });

  if (!product) throw new ApiError(400, "Product creation failed");

  return product;
};

export const getProductService = async (query: GetProductDto) => {
  const { id } = query;

  const product = await ProductModel.findById(id).exec();

  if (!product) throw new ApiError(400, "Product not found");

  return product;
};

export const updateProductService = async (
  payload: UpdateProductDto["body"],
  id: string,
) => {
  const { name, description, price } = payload;

  const updatedProduct = await ProductModel.findOneAndUpdate(
    { _id: id },
    { name, description, price },
    {
      new: true,
      runValidators: true,
    },
  );

  if (!updatedProduct) {
    throw new ApiError(404, "Product not found or update failed");
  }

  return updatedProduct;
};

export const deleteProductService = async (id: string) => {
  const deletedProduct = await ProductModel.findByIdAndDelete(id).exec();

  if (!deletedProduct) {
    throw new ApiError(404, "Product not found or delete failed");
  }

  return deletedProduct;
};
