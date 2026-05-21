import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import status from "http-status";
import { prisma } from "../../lib/prisma.js";
import { env } from "../../config/config.js";
import {type RegisterPayload, type LoginPayload} from "./auth.interfaces.js";
import SendEmail from "../../utils/sendEmail.js";
import verifyEmailTemplate from "../../templates/verifyEmailTemplate.js";


// register user
const registerUser = async (
    payload: RegisterPayload
) => {

    const { name, email, password } = payload;

    // check existing user
    const existingUser = await prisma.user.findUnique({
        where: {
            email
        }
    });

    if (existingUser) {
        throw new Error("User already exists");
    }

    // hash password
    const hashedPassword = await bcrypt.hash(
        password,
        10
    );

    // generate verification token
    const verificationToken = jwt.sign(
        {
            email
        },
        env.JWT_SECRET,
        {
            expiresIn: "1d"
        }
    );

    // create user
    const user = await prisma.user.create({
        data: {
            name,
            email,
            password: hashedPassword,

            verificationToken,

            verificationExp: new Date(
                Date.now() + 24 * 60 * 60 * 1000
            )
        },

        select: {
            id: true,
            name: true,
            email: true,
            isVerified: true,
            createdAt: true
        }
    });

    // verification url
    const verificationLink =
        `http://localhost:5000/api/v1/auth/verify-email?token=${verificationToken}`;

    // send email
    await SendEmail({
        to: email,
        subject: "Verify Your Email",

        html: verifyEmailTemplate({
            name,
            verificationLink
        })
    });

    return user;
};


// verify email
const verifyEmail = async (
    token: string
) => {

    // check token
    if (!token) {
        throw new Error("Verification token is required");
    }

    let decoded: { email: string };

    // verify jwt
    try {

        decoded = jwt.verify(
            token,
            env.JWT_SECRET
        ) as {
            email: string;
        };

    } catch {

        throw new Error(
            "Invalid or expired token"
        );
    }

    // find user
    const user = await prisma.user.findUnique({
        where: {
            email: decoded.email
        }
    });

    if (!user) {
        throw new Error("User not found");
    }

    // already verified
    if (user.isVerified) {
        throw new Error(
            "Email already verified"
        );
    }

    // token mismatch
    if (
        user.verificationToken !== token
    ) {
        throw new Error(
            "Invalid verification token"
        );
    }

    // token expiry check
    if (
        user.verificationExp &&
        user.verificationExp < new Date()
    ) {
        throw new Error(
            "Verification token expired"
        );
    }

    // update user
    await prisma.user.update({
        where: {
            id: user.id
        },

        data: {
            isVerified: true,
            verificationToken: null,
            verificationExp: null
        }
    });

    return {
        success: true,
        message: "Email verified successfully"
    };
};



const loginUser = async (
    payload: LoginPayload ) => {

    const {email, password} = payload;

    // find user
    const user = await prisma.user.findUnique({
        where: {
            email
        }
    });

    if (!user) {
        throw new Error("user not found");
    }

    // Check email verification
    if (!user.isVerified) {
        throw new Error("Please verify your email first");
    }

    // Compare password
    const isPasswordMatched =
        await bcrypt.compare(
            password,
            user.password
        );

    if (!isPasswordMatched) {
        throw new Error("Invalid credentials");
    }

    // Generate access token
    const accessToken = jwt.sign(
        {
            userId: user.id,
            email: user.email,
            role: user.role
        },

        env.JWT_SECRET,

        {
            expiresIn: "7d"
        }
    );

    return {
        accessToken,

        user: {
            id: user.id,
            username: user.name,
            email: user.email,
            role: user.role
        }
    };
};


export const authService = {
    registerUser,
    verifyEmail,
    loginUser
};