import { getProductByCategoryId } from "../controllers/product/product.js";

import { garAllCategories } from "../controllers/product/category.js";

export const categoryRoutes = async (fastify, options) => {
  fastify.get("/categories", garAllCategories);
};

export const ProductRoutes = async (fastify, options) => {
  fastify.get("/products/:categoryId", getProductByCategoryId);
};
