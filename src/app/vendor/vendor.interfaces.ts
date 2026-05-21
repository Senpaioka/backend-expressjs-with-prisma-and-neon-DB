import {type Vendor, type User} from "../../../generated/prisma/client.js";


// Create Vendor Payload
export interface CreateVendorPayload {
    userId: string;
    shopName: string;
}


// Update Vendor Payload
export interface UpdateVendorPayload {
    shopName?: string;
}


// Vendor With User Relation
export interface VendorWithUser
extends Vendor {

    user?: Omit<
        User,
        "password"
    >;
}