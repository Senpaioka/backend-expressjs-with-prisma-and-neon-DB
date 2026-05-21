import express, {Router} from "express";
import orderController from "./order.controller.js";
import validateSchema from "../../middlewares/validateSchema.js";
import {createOrderSchema, updateOrderSchema} from "./order.validation.js";


const route: Router = express.Router();

/**
 * Create order
 */

route.post(
    "/create",
    validateSchema(
        createOrderSchema
    ),
    orderController.createOrder
);

/**
 * Get all orders
 */

route.get(
    "/",
    orderController.getAllOrders
);

/**
 * Get single order
 */

route.get(
    "/:id",
    orderController.getSingleOrder
);

/**
 * Update order status
 */

route.patch(
    "/:id",
    validateSchema(
        updateOrderSchema
    ),
    orderController.updateOrder
);

/**
 * Delete order
 */

route.delete(
    "/:id",
    orderController.deleteOrder
);

export const orderRoutes = route;