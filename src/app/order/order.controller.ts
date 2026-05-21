import status from "http-status";
import type {Request, Response} from "express";
import catchAsync from "../../utils/catchAsync.js";
import sendResponse from "../../utils/sendResponse.js";
import AppError from "../../utils/AppError.js";
import { orderService } from "./order.service.js";

/**
 * Create Order
 */

const createOrder =
    catchAsync(async (
        req: Request,
        res: Response
    ) => {

        const result =
            await orderService.createOrder(
                req.body
            );

        sendResponse(res, {
            statusCode:
                status.CREATED,

            success: true,

            message:
                "Order created successfully",

            data: result
        });
    });

/**
 * Get All Orders
 */

const getAllOrders =
    catchAsync(async (
        req: Request,
        res: Response
    ) => {

        const result =
            await orderService.getAllOrders();

        sendResponse(res, {
            statusCode:
                status.OK,

            success: true,

            message:
                "Orders retrieved successfully",

            data: result
        });
    });

/**
 * Get Single Order
 */

const getSingleOrder =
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
                "Invalid order id"
            );
        }

        const result =
            await orderService.getSingleOrder(
                id
            );

        sendResponse(res, {
            statusCode:
                status.OK,

            success: true,

            message:
                "Order retrieved successfully",

            data: result
        });
    });

/**
 * Update Order
 */

const updateOrder =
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
                "Invalid order id"
            );
        }

        const result =
            await orderService.updateOrder(
                id,
                req.body
            );

        sendResponse(res, {
            statusCode:
                status.OK,

            success: true,

            message:
                "Order updated successfully",

            data: result
        });
    });

/**
 * Delete Order
 */

const deleteOrder =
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
                "Invalid order id"
            );
        }

        await orderService.deleteOrder(
            id
        );

        sendResponse(res, {
            statusCode:
                status.OK,

            success: true,

            message:
                "Order deleted successfully",

            data: null
        });
    });

export default {
    createOrder,
    getAllOrders,
    getSingleOrder,
    updateOrder,
    deleteOrder
};