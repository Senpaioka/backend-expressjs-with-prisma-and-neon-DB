import status from "http-status";
import type {Request, Response} from "express";
import catchAsync from "../../utils/catchAsync.js";
import sendResponse from "../../utils/sendResponse.js";
import {vendorService} from "./vendor.service.js";
import getParam from "../../utils/getParam.js";

/**
 * Create Vendor
 */

const createVendor =
    catchAsync(async (
        req: Request,
        res: Response ) => {

        const result = await vendorService.createVendor(
                req.body
            );

        sendResponse(res, {
            statusCode:
                status.CREATED,

            success: true,

            message:
                "Vendor created successfully",

            data: result
        });
    });

/**
 * Get All Vendors
 */

const getAllVendors =
    catchAsync(async (
        req: Request,
        res: Response ) => {

        const result =
            await vendorService.getAllVendors();

        sendResponse(res, {
            statusCode:
                status.OK,

            success: true,

            message:
                "Vendors retrieved successfully",

            data: result
        });
    });

/**
 * Get Single Vendor
 */

const getSingleVendor =
    catchAsync(async (
        req: Request,
        res: Response ) => {

        const id = getParam(
            req.params.id,
            "vendor id"
        );;

        const result = await vendorService.getSingleVendor(
                id
            );

        sendResponse(res, {
            statusCode:
                status.OK,

            success: true,

            message:
                "Vendor retrieved successfully",

            data: result
        });
    });

/**
 * Update Vendor
 */

const updateVendor =
    catchAsync(async (
        req: Request,
        res: Response
    ) => {

        const id = getParam(
            req.params.id,
            "vendor id"
        );

        const result =
            await vendorService.updateVendor(
                id,
                req.body
            );

        sendResponse(res, {
            statusCode:
                status.OK,

            success: true,

            message:
                "Vendor updated successfully",

            data: result
        });
    });

/**
 * Delete Vendor
 */

const deleteVendor =
    catchAsync(async (
        req: Request,
        res: Response
    ) => {

        const id = getParam(
            req.params.id,
            "vendor id"
        );

        const result =
            await vendorService.deleteVendor(
                id
            );

        sendResponse(res, {
            statusCode:
                status.OK,

            success: true,

            message:
                "Vendor deleted successfully",

            data: result
        });
    });

export default {
    createVendor,
    getAllVendors,
    getSingleVendor,
    updateVendor,
    deleteVendor
};
