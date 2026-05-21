import type {Product, Vendor} from "../../../generated/prisma/client.js";

/**
 * Create Product Payload
 */

export interface CreateProductPayload {
    vendorId: string;
    productName: string;
    productDescription: string;
    productPrice: number;
    stock: number;
}

/**
 * Update Product Payload
 */

export interface UpdateProductPayload {
    productName?: string;
    productDescription?: string;
    productPrice?: number;
    stock?: number;
}

/**
 * Product With Vendor Relation
 */

export interface ProductWithVendor
extends Product {
    vendor?: Vendor;
}