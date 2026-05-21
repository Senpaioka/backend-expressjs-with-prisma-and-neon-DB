import status from "http-status";
import { prisma } from "../../lib/prisma.js";
import AppError from "../../utils/AppError.js";
import type {CreateOrderPayload, UpdateOrderPayload} from "./order.interfaces.js";

/**
 * Create Order
 */

const createOrder = async (
    payload: CreateOrderPayload
) => {

    const {
        userId,
        productId,
        quantity
    } = payload;

    /**
     * Check user exists
     */

    const user =
        await prisma.user.findUnique({

            where: {
                id: userId
            }
        });

    if (!user) {
        throw new AppError(
            status.NOT_FOUND,
            "User not found"
        );
    }

    /**
     * Check product exists
     */

    const product =
        await prisma.product.findUnique({

            where: {
                id: productId
            }
        });

    if (!product) {
        throw new AppError(
            status.NOT_FOUND,
            "Product not found"
        );
    }

    /**
     * Check stock
     */

    if (
        product.stock < quantity
    ) {
        throw new AppError(
            status.BAD_REQUEST,
            "Insufficient stock"
        );
    }

    /**
     * Calculate total price
     */

    const totalPrice =
        Number(
            product.productPrice
        ) * quantity;

    /**
     * Transaction
     */

    const result =
        await prisma.$transaction(
            async (tx) => {

                /**
                 * Create order
                 */

                const order =
                    await tx.order.create({

                        data: {
                            userId,
                            productId,
                            quantity,
                            totalPrice
                        },

                        include: {

                            user: {
                                select: {
                                    id: true,
                                    name: true,
                                    email: true,
                                    role: true
                                }
                            },

                            product: {
                                include: {
                                    vendor: true
                                }
                            }
                        }
                    });

                /**
                 * Reduce stock
                 */

                await tx.product.update({

                    where: {
                        id: productId
                    },

                    data: {
                        stock: {
                            decrement:
                                quantity
                        }
                    }
                });

                return order;
            }
        );

    return result;
};

/**
 * Get All Orders
 */

const getAllOrders = async () => {

    const result =
        await prisma.order.findMany({

            include: {

                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        role: true
                    }
                },

                product: {
                    include: {
                        vendor: true
                    }
                }
            },

            orderBy: {
                createdAt: "desc"
            }
        });

    return result;
};

/**
 * Get Single Order
 */

const getSingleOrder = async (
    id: string
) => {

    const result =
        await prisma.order.findUnique({

            where: {
                id
            },

            include: {

                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        role: true
                    }
                },

                product: {
                    include: {
                        vendor: true
                    }
                }
            }
        });

    if (!result) {
        throw new AppError(
            status.NOT_FOUND,
            "Order not found"
        );
    }

    return result;
};

/**
 * Update Order
 */

const updateOrder = async (
    id: string,
    payload: UpdateOrderPayload
) => {

    /**
     * Find order
     */

    const order =
        await prisma.order.findUnique({

            where: {
                id
            }
        });

    if (!order) {
        throw new AppError(
            status.NOT_FOUND,
            "Order not found"
        );
    }

    /**
     * Only pending orders
     */

    if (
        order.status !==
        "PENDING"
    ) {
        throw new AppError(
            status.BAD_REQUEST,
            "Only pending orders can be updated"
        );
    }

    /**
     * Remove undefined fields
     */

    const updateData =
        Object.fromEntries(

            Object.entries(payload)
                .filter(
                    ([_, value]) =>
                        value !== undefined
                )
        );

    /**
     * Update order
     */

    const result =
        await prisma.order.update({

            where: {
                id
            },

            data: updateData,

            include: {

                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        role: true
                    }
                },

                product: {
                    include: {
                        vendor: true
                    }
                }
            }
        });

    return result;
};

/**
 * Delete Order
 */

const deleteOrder = async (
    id: string
) => {

    /**
     * Find order
     */

    const order =
        await prisma.order.findUnique({

            where: {
                id
            }
        });

    if (!order) {
        throw new AppError(
            status.NOT_FOUND,
            "Order not found"
        );
    }

    /**
     * Only pending orders
     */

    if (
        order.status !==
        "PENDING"
    ) {
        throw new AppError(
            status.BAD_REQUEST,
            "Only pending orders can be cancelled"
        );
    }

    /**
     * Transaction
     */

    await prisma.$transaction(
        async (tx) => {

            /**
             * Restore stock
             */

            await tx.product.update({

                where: {
                    id: order.productId
                },

                data: {
                    stock: {
                        increment:
                            order.quantity
                    }
                }
            });

            /**
             * Delete order
             */

            await tx.order.delete({

                where: {
                    id
                }
            });
        }
    );

    return null;
};

export const orderService = {
    createOrder,
    getAllOrders,
    getSingleOrder,
    updateOrder,
    deleteOrder
};