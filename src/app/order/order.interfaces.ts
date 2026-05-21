import type {Order, Product, User, OrderStatus} from "../../../generated/prisma/client.js";

/**
 * Create Order Payload
 */

export interface CreateOrderPayload {
    userId: string;
    productId: string;
    quantity: number;
}

/**
 * Update Order Payload
 */

export interface UpdateOrderPayload {
    quantity?: number;
    status?: OrderStatus;
}

/**
 * Order With Relations
 */

export interface OrderWithRelations
extends Order {

    user?: Omit<
        User,
        "password"
    >;

    product?: Product;
}