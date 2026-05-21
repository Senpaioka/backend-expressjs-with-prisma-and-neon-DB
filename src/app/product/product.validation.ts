import { z } from "zod";

/**
 * Create Product Schema
 */

export const createProductSchema =
    z.object({

        vendorId: z
            .uuid("Invalid vendor id"),

        productName: z
            .string()
            .min(
                3,
                "Product name must be at least 3 characters"
            )
            .max(
                150,
                "Product name cannot exceed 150 characters"
            )
            .trim(),

        productDescription: z
            .string()
            .min(
                10,
                "Description must be at least 10 characters"
            )
            .max(
                5000,
                "Description is too long"
            )
            .trim(),

        productPrice: z
            .number()
            .positive(
                "Product price must be greater than 0"
            ),

        stock: z
            .number()
            .int(
                "Stock must be an integer"
            )
            .min(
                0,
                "Stock cannot be negative"
            )
    });

/**
 * Update Product Schema
 */

export const updateProductSchema =
    z.object({

        productName: z
            .string()
            .min(
                3,
                "Product name must be at least 3 characters"
            )
            .max(
                150,
                "Product name cannot exceed 150 characters"
            )
            .trim()
            .optional(),

        productDescription: z
            .string()
            .min(
                10,
                "Description must be at least 10 characters"
            )
            .max(
                5000,
                "Description is too long"
            )
            .trim()
            .optional(),

        productPrice: z
            .number()
            .positive(
                "Product price must be greater than 0"
            )
            .optional(),

        stock: z
            .number()
            .int(
                "Stock must be an integer"
            )
            .min(
                0,
                "Stock cannot be negative"
            )
            .optional()
    });

/**
 * Type Inference
 */

export type CreateProductPayload = z.infer<typeof createProductSchema>;
export type UpdateProductPayload = z.infer<typeof updateProductSchema>;

