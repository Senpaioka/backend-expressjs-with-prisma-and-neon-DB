import express, {Router} from "express";
import upload from "../../middlewares/multer.js";
import {uploadController} from "./upload.controller.js";


const router: Router = express.Router();

/**
 * Upload Image
 */

router.post(
    "/image",
    upload.single("image"),
    uploadController.uploadImage
);

/**
 * Get All Images
 */

router.get(
    "/",
    uploadController.getAllImages
);

/**
 * Delete Image
 */

router.delete(
    "/:id",
    uploadController.deleteImage
);

export const uploadRoutes = router;