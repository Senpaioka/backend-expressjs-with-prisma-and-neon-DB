import multer from "multer";

/**
 * Memory Storage
 */

const storage =
    multer.memoryStorage();

/**
 * File Filter
 */

const fileFilter:
multer.Options["fileFilter"] = (req, file, cb) => {

    const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/webp"
    ];

    if (
        allowedTypes.includes(
            file.mimetype
        )
    ) {

        cb(
            null,
            true
        );

    } else {

        cb(
            new Error(
                "Only jpg, png, webp allowed"
            )
        );
    }
};

const upload = multer({

        storage,

        limits: {
            fileSize:
                5 * 1024 * 1024
        },

        fileFilter
    });

    
export default upload;