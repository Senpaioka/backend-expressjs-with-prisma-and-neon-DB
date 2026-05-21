import status from "http-status";
import type {Request, Response} from "express";
import catchAsync from "../../utils/catchAsync.js";
import sendResponse from "../../utils/sendResponse.js";
import AppError from "../../utils/AppError.js";
import { uploadService } from "./upload.service.js";

/**
 * Upload Image
 */

const uploadImage =
    catchAsync(async (
        req: Request,
        res: Response ) => {

        if (!req.file) {

            throw new AppError(

                status.BAD_REQUEST,

                "No image uploaded"
            );
        }

        const result = await uploadService.uploadImage(
                req.file
            );

        sendResponse(res, {

            statusCode:
                status.CREATED,

            success: true,

            message:
                "Image uploaded successfully",

            data: result
        });
    });

/**
 * Get All Images
 */

const getAllImages =
    catchAsync(async (
        req: Request,
        res: Response ) => {

        const result = await uploadService.getAllImages();

        sendResponse(res, {

            statusCode:
                status.OK,

            success: true,

            message:
                "Images retrieved successfully",

            data: result
        });
    });

/**
 * Delete Image
 */

const deleteImage =
    catchAsync(async (
        req: Request,
        res: Response ) => {

        const id = req.params.id as string;

        await uploadService.deleteImage(
            id
        );

        sendResponse(res, {

            statusCode:
                status.OK,

            success: true,

            message:
                "Image deleted successfully",

            data: null
        });
    });

export const uploadController = {
    uploadImage,
    getAllImages,
    deleteImage
};