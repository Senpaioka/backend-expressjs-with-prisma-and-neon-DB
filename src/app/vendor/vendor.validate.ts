import { z } from "zod";

// Create Vendor Schema
export const createVendorSchema =
    z.object({

        userId: z
            .uuid("Invalid user id"),

        shopName: z
            .string()
            .min(
                3,
                "Shop name must be at least 3 characters"
            )
            .max(
                100,
                "Shop name cannot exceed 100 characters"
            )
            .trim()
    }).strict();


// Update Vendor Schema
export const updateVendorSchema =
    z.object({

        shopName: z
            .string()
            .min(
                3,
                "Shop name must be at least 3 characters"
            )
            .max(
                100,
                "Shop name cannot exceed 100 characters"
            )
            .trim()
            .optional()
    });


// Type Inference
export type CreateVendorPayload = z.infer<typeof createVendorSchema>;
export type UpdateVendorPayload = z.infer<typeof updateVendorSchema>;

