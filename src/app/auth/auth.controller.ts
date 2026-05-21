import {type Request,type Response } from "express";
import status from "http-status";
import catchAsync from "../../utils/catchAsync.js";
import sendResponse from "../../utils/sendResponse.js";
import { authService } from "./auth.service.js";
import {env} from '../../config/config.js';


// registration
const register = catchAsync(async (
    req: Request,
    res: Response ) => {

    const result = await authService.registerUser(
        req.body
    );

    sendResponse(res, {
        statusCode: status.CREATED,
        success: true,
        message: "User registered successfully",
        data: result
    });
});



// login
const login = catchAsync(async (
    req: Request,
    res: Response ) => {

    const result =
        await authService.loginUser(
            req.body
        );

    // Set cookie
    res.cookie(
        "accessToken",
        result.accessToken,
        {
            httpOnly: true,

            secure:
                env.NODE_ENV === "PROD",

            sameSite: "strict",

            maxAge:
                7 * 24 * 60 * 60 * 1000
        }
    );

    sendResponse(res, {
        statusCode: status.OK,
        success: true,
        message:
            "User logged in successfully",
        data: result
    });
});


// verify email
const verifyEmail = catchAsync(async (
    req: Request,
    res: Response
) => {

    const token = req.query.token as string;

    const result = await authService.verifyEmail(
        token
    );

    sendResponse(res, {
        statusCode: status.OK,
        success: true,
        message: "Email verified successfully",
        data: result
    });
});


export default {
    register,
    login,
    verifyEmail
}