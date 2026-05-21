import http from "http";
import app from "./app.js";
import { prisma } from '../lib/prisma.js';
import { env } from "../src/config/config.js";

// environment variables
const PORT = process.env.PORT || 5000;

// create server
const server = http.createServer(app);

// connect database and start server
async function main() {
    try {
        // checking database connection
        await prisma.$connect();

        console.log("✅ Database connected successfully.");

        server.listen(PORT, () => {
            console.log(`🚀 Server running successfully at http://localhost:${env.PORT}`);
        });
    } catch (error) {
        console.error("❌ Failed to start server:", error);

        await prisma.$disconnect();

        process.exit(1);
    }
}

// run server
main();

// graceful shutdown
process.on("SIGINT", async () => {
    console.log("🛑 SIGINT received. Shutting down gracefully...");

    await prisma.$disconnect();

    server.close(() => {
        console.log("💤 Server closed.");
        process.exit(0);
    });
});

process.on("SIGTERM", async () => {
    console.log("🛑 SIGTERM received. Shutting down gracefully...");

    await prisma.$disconnect();

    server.close(() => {
        console.log("💤 Server closed.");
        process.exit(0);
    });
});