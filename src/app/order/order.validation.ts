import { z } from "zod";

/**
 * Order Status Enum
 */

export const orderStatusEnum =
    z.enum([
        "PENDING",
        "PROCESSING",
        "SHIPPED",
        "DELIVERED",
        "CANCELLED"
    ]);

/**
 * Create Order Schema
 */

export const createOrderSchema =
    z.object({

        userId: z
            .uuid("Invalid user id"),

        productId: z
            .uuid("Invalid product id"),

        quantity: z
            .number()
            .int(
                "Quantity must be an integer"
            )
            .min(
                1,
                "Quantity must be at least 1"
            )
    });

/**
 * Update Order Schema
 */

export const updateOrderSchema =
    z.object({

        quantity: z
            .number()
            .int(
                "Quantity must be an integer"
            )
            .min(
                1,
                "Quantity must be at least 1"
            )
            .optional(),

        status: orderStatusEnum
            .optional()
    });

/**
 * Type Inference
 */

export type CreateOrderPayload = z.infer<typeof createOrderSchema>;
export type UpdateOrderPayload = z.infer<typeof updateOrderSchema>;