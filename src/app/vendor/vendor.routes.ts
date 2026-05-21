import express, {Router} from "express";
import vendorController from "./vendor.controller.js";
import validateSchema from "../../middlewares/validateSchema.js";
import {createVendorSchema, updateVendorSchema} from "./vendor.validate.js";


const route: Router = express.Router();

// Create vendor
 route.post(
    "/create-vendor",
    validateSchema(
        createVendorSchema
    ),
    vendorController.createVendor
);

// Get all vendors
route.get(
    "/",
    vendorController.getAllVendors
);


// Get single vendor
route.get(
    "/:id",
    vendorController.getSingleVendor
);


// Update vendor
route.patch(
    "/:id",
    validateSchema(
        updateVendorSchema
    ),
    vendorController.updateVendor
);


//Delete vendor
route.delete(
    "/:id",
    vendorController.deleteVendor
);

export const vendorRoutes = route;