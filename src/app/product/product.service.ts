import status from "http-status";
import { prisma } from "../../lib/prisma.js";
import AppError from "../../utils/AppError.js";
import type {CreateProductPayload, UpdateProductPayload} from "./product.interfaces.js";

/**
 * Create Product
 */

const createProduct = async (
    payload: CreateProductPayload
) => {

    const {
        vendorId,
        productName,
        productDescription,
        productPrice,
        stock
    } = payload;

    /**
     * Check vendor exists
     */

    const existingVendor =
        await prisma.vendor.findUnique({
            where: {
                id: vendorId
            }
        });

    if (!existingVendor) {
        throw new AppError(
            status.NOT_FOUND,
            "Vendor not found"
        );
    }

    /**
     * Create product
     */

    const result =
        await prisma.product.create({

            data: {
                vendorId,
                productName,
                productDescription,
                productPrice,
                stock
            },

            include: {
                vendor: {
                    include: {
                        user: {
                            select: {
                                id: true,
                                name: true,
                                email: true,
                                role: true
                            }
                        }
                    }
                }
            }
        });

    return result;
};

/**
 * Get All Products
 */

const getAllProducts = async () => {

    const result =
        await prisma.product.findMany({

            include: {
                vendor: {
                    include: {
                        user: {
                            select: {
                                id: true,
                                name: true,
                                email: true,
                                role: true
                            }
                        }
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
 * Get Single Product
 */

const getSingleProduct = async (
    id: string
) => {

    const result =
        await prisma.product.findUnique({

            where: {
                id
            },

            include: {
                vendor: {
                    include: {
                        user: {
                            select: {
                                id: true,
                                name: true,
                                email: true,
                                role: true
                            }
                        }
                    }
                }
            }
        });

    if (!result) {
        throw new AppError(
            status.NOT_FOUND,
            "Product not found"
        );
    }

    return result;
};

/**
 * Update Product
 */

const updateProduct = async (
    id: string,
    payload: UpdateProductPayload
) => {

    /**
     * Check product exists
     */

    const existingProduct =
        await prisma.product.findUnique({
            where: {
                id
            }
        });

    if (!existingProduct) {
        throw new AppError(
            status.NOT_FOUND,
            "Product not found"
        );
    }

    /**
     * Remove undefined fields
     */

    const updateData =
        Object.fromEntries(

            Object.entries(payload).filter(
                ([_, value]) =>
                    value !== undefined
            )
        );

    /**
     * Update product
     */

    const result =
        await prisma.product.update({

            where: {
                id
            },

            data: updateData,

            include: {
                vendor: {
                    include: {
                        user: {
                            select: {
                                id: true,
                                name: true,
                                email: true,
                                role: true
                            }
                        }
                    }
                }
            }
        });

    return result;
};

/**
 * Delete Product
 */

const deleteProduct = async (
    id: string
) => {

    /**
     * Check product exists
     */

    const existingProduct =
        await prisma.product.findUnique({
            where: {
                id
            }
        });

    if (!existingProduct) {
        throw new AppError(
            status.NOT_FOUND,
            "Product not found"
        );
    }

    /**
     * Delete product
     */

    await prisma.product.delete({
        where: {
            id
        }
    });

    return null;
};

export const productService = {
    createProduct,
    getAllProducts,
    getSingleProduct,
    updateProduct,
    deleteProduct
};