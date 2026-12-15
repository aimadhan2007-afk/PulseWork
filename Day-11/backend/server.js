
import "dotenv/config";

import http from "http";
import { Server } from "socket.io";

import app from "./app.js";
import connectDB from "./config/db.js";
import logger from "./config/logger.js";
import { configureCloudinary } from "./config/cloudinary.js";

import { setIO } from "./utils/socketStore.js";
import { setupSockets } from "./sockets/socketHandler.js";

for (const name of ["MONGO_URI", "JWT_SECRET"]) {
    if (!process.env[name]) {
        console.error(`Missing ${name} in .env`);
        process.exit(1);
    }
}

const server = http.createServer(app);

const clientUrl =
    process.env.CLIENT_URL || "http://localhost:5173";

const io = new Server(server, {
    cors: {
        origin: process.env.SOCKET_CORS_ORIGIN || clientUrl,
        credentials: true,
    },
});

setIO(io);
setupSockets(io);

const PORT = process.env.PORT || 5000;

const start = async () => {
    await connectDB();

    configureCloudinary();

    server.listen(PORT, () => {
        logger.info(`Server running on port ${PORT}`);
    });
};

start();
