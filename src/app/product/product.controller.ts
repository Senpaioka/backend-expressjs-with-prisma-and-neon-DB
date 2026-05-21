import status from "http-status";
import type { Request, Response} from "express";
import catchAsync from "../../utils/catchAsync.js";
import sendResponse from "../../utils/sendResponse.js";
import AppError from "../../utils/AppError.js";
import { productService } from "./product.service.js";

/**
 * Create Product
 */

const createProduct =
    catchAsync(async (
        req: Request,
        res: Response
    ) => {

        const result =
            await productService.createProduct(
                req.body
            );

        sendResponse(res, {
            statusCode:
                status.CREATED,

            success: true,

            message:
                "Product created successfully",

            data: result
        });
    });

/**
 * Get All Products
 */

const getAllProducts =
    catchAsync(async (
        req: Request,
        res: Response
    ) => {

        const result =
            await productService.getAllProducts();

        sendResponse(res, {
            statusCode:
                status.OK,

            success: true,

            message:
                "Products retrieved successfully",

            data: result
        });
    });

/**
 * Get Single Product
 */

const getSingleProduct =
    catchAsync(async (
        req: Request,
        res: Response
    ) => {

        const id =
            req.params.id;

        if (
            !id ||
            Array.isArray(id)
        ) {
            throw new AppError(
                status.BAD_REQUEST,
                "Invalid product id"
            );
        }

        const result =
            await productService.getSingleProduct(
                id
            );

        sendResponse(res, {
            statusCode:
                status.OK,

            success: true,

            message:
                "Product retrieved successfully",

            data: result
        });
    });

/**
 * Update Product
 */

const updateProduct =
    catchAsync(async (
        req: Request,
        res: Response
    ) => {

        const id =
            req.params.id;

        if (
            !id ||
            Array.isArray(id)
        ) {
            throw new AppError(
                status.BAD_REQUEST,
                "Invalid product id"
            );
        }

        const result =
            await productService.updateProduct(
                id,
                req.body
            );

        sendResponse(res, {
            statusCode:
                status.OK,

            success: true,

            message:
                "Product updated successfully",

            data: result
        });
    });

/**
 * Delete Product
 */

const deleteProduct =
    catchAsync(async (
        req: Request,
        res: Response
    ) => {

        const id =
            req.params.id;

        if (
            !id ||
            Array.isArray(id)
        ) {
            throw new AppError(
                status.BAD_REQUEST,
                "Invalid product id"
            );
        }

        await productService.deleteProduct(
            id
        );

        sendResponse(res, {
            statusCode:
                status.OK,

            success: true,

            message:
                "Product deleted successfully",

            data: null
        });
    });

export default {
    createProduct,
    getAllProducts,
    getSingleProduct,
    updateProduct,
    deleteProduct
};