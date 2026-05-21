import { type Request, type Response, type NextFunction } from "express";
import status from "http-status";

const notFound = (
    req: Request,
    res: Response,
    next: NextFunction ) => {

    res.status(status.NOT_FOUND).json({
        success: false,
        message: "API Not Found",
        error: {
            path: req.originalUrl,
            method: req.method
        }
    });
};

export default notFound;