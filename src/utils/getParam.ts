import status from "http-status";
import AppError from "./AppError.js";


const getParam = (
    value:
        string |
        string[] |
        undefined,

    fieldName: string
): string => {

    if (
        !value ||
        Array.isArray(value)
    ) {
        throw new AppError(
            status.BAD_REQUEST,
            `Invalid ${fieldName}`
        );
    }

    return value;
};

export default getParam;