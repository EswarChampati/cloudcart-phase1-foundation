import { productApi } from "../../../services/api-client";

export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  images: string[];
}

export async function getProducts(): Promise<Product[]> {
  const response = await productApi.get("/products");

  return response.data.data;
}

export async function getProductById(
  id: string
): Promise<Product> {
  const response = await productApi.get(`/products/${id}`);

  return response.data.data;
}