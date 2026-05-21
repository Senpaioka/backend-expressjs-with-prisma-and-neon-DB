import express, {Router} from "express";
import productController from "./product.controller.js";
import validateSchema from "../../middlewares/validateSchema.js";
import {createProductSchema, updateProductSchema} from "./product.validation.js";

const route: Router = express.Router();

/**
 * Create product
 */

route.post(
    "/create",
    validateSchema(
        createProductSchema
    ),
    productController.createProduct
);

/**
 * Get all products
 */

route.get(
    "/",
    productController.getAllProducts
);

/**
 * Get single product
 */

route.get(
    "/:id",
    productController.getSingleProduct
);

/**
 * Update product
 */

route.patch(
    "/:id",
    validateSchema(
        updateProductSchema
    ),
    productController.updateProduct
);

/**
 * Delete product
 */

route.delete(
    "/:id",
    productController.deleteProduct
);

export const productRoutes = route;  