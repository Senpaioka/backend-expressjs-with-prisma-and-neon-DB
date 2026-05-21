import streamifier from "streamifier";
import cloudinary from "../../config/cloudinary.js";
import { prisma } from "../../lib/prisma.js";


const uploadImage = async (
    
    file: Express.Multer.File ) => {

    return new Promise(
        (
            resolve,
            reject
        ) => {

            const stream = cloudinary.uploader.upload_stream(

                    {
                        folder:
                            "rise-together"
                    },

                    async (
                        error,
                        result
                    ) => {

                        if (
                            error ||
                            !result
                        ) {

                            reject(error);

                            return;
                        }

                        /**
                         * Save image in DB
                         */

                        const savedImage = await prisma.image.create({

                                data: {

                                    imageUrl:
                                        result.secure_url,

                                    publicId:
                                        result.public_id
                                }
                            });

                        resolve(savedImage);
                    }
                );

            streamifier.createReadStream(
                    file.buffer
                )
                .pipe(stream);
        }
    );
};


const getAllImages = async () => {

    const result = await prisma.image.findMany({

            orderBy: {
                createdAt:
                    "desc"
            }
        });

    return result;
};



const deleteImage = async (
    id: string ) => {

    /**
     * Find image
     */

    const image = await prisma.image.findUnique({

            where: {
                id
            }
        });

    if (!image) {

        throw new Error(
            "Image not found"
        );
    }

    /**
     * Delete from Cloudinary
     */

    if (image.publicId) {

        await cloudinary.uploader.destroy(
            image.publicId
        );
    }

    /**
     * Delete from DB
     */

    await prisma.image.delete({

        where: {
            id
        }
    });

    return null;
};

export const uploadService = {
    uploadImage,
    getAllImages,
    deleteImage
};