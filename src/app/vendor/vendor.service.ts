import status from "http-status";
import { prisma } from "../../lib/prisma.js";
import AppError from "../../utils/AppError.js";
import type {CreateVendorPayload, UpdateVendorPayload} from "./vendor.validate.js";

/**
 * Create Vendor
 */

const createVendor = async (
    payload: CreateVendorPayload ) => {

    const {
        userId,
        shopName
    } = payload;

    /**
     * Check user exists
     */

    const existingUser = await prisma.user.findUnique({
            where: {
                id: userId
            }
        });

    if (!existingUser) {
        throw new AppError(
            status.NOT_FOUND,
            "User not found"
        );
    }

    /**
     * Check user already has vendor
     */

    const existingVendor = await prisma.vendor.findUnique({
            where: {
                userId
            }
        });

    if (existingVendor) {
        throw new AppError(
            status.CONFLICT,
            "Vendor already exists for this user"
        );
    }

    /**
     * Create vendor
     */

    const result = await prisma.vendor.create({
            data: {
                userId,
                shopName
            },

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
        });

    return result;
};

/**
 * Get All Vendors
 */

const getAllVendors = async () => {

    const result = await prisma.vendor.findMany({

            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        role: true
                    }
                },

                products: true
            },

            orderBy: {
                shopName: "asc"
            }
        });

    return result;
};

/**
 * Get Single Vendor
 */

const getSingleVendor = async (
    id: string
) => {

    const result = await prisma.vendor.findUnique({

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

                products: true
            }
        });

    if (!result) {
        throw new AppError(
            status.NOT_FOUND,
            "Vendor not found"
        );
    }

    return result;
};

/**
 * Update Vendor
 */

const updateVendor = async (
    id: string,
    payload: UpdateVendorPayload ) => {

    /**
     * Check vendor exists
     */

    const existingVendor = await prisma.vendor.findUnique({
            where: {
                id
            }
        });

    if (!existingVendor) {
        throw new AppError(
            status.NOT_FOUND,
            "Vendor not found"
        );
    }

    /**
     * Update vendor
     */

    const updateData = Object.fromEntries(

            Object.entries(payload).filter(
                ([_, value]) =>
                    value !== undefined
            )
        );

    const result = await prisma.vendor.update({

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
                }
            }
        });
    }

/**
 * Delete Vendor
 */

const deleteVendor = async (
    id: string ) => {

    /**
     * Check vendor exists
     */

    const existingVendor = await prisma.vendor.findUnique({
            where: {
                id
            }
        });

    if (!existingVendor) {
        throw new AppError(
            status.NOT_FOUND,
            "Vendor not found"
        );
    }

    /**
     * Delete vendor
     */

    await prisma.vendor.delete({
        where: {
            id
        }
    });

    return null;
};

export const vendorService = {
    createVendor,
    getAllVendors,
    getSingleVendor,
    updateVendor,
    deleteVendor
};