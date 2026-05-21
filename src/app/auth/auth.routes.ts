import express, { Router } from "express";
import authController from "./auth.controller.js";
import validateSchema from "../../middlewares/validateSchema.js";
import {registerSchema, loginSchema} from "./auth.validation.js";

const route: Router = express.Router();

// User registration
route.post(
    "/register",
    validateSchema(registerSchema),
    authController.register
);

// User login
route.post(
    "/login",
    validateSchema(loginSchema),
    authController.login
);

// verify email
route.get(
    "/verify-email",
    authController.verifyEmail
);

export const authRoutes = route;