
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import bcrypt from "bcrypt";

import connectDB from "./config/db.js";
import User from "./models/userModel.js";
import userRoute from "./routes/userRoute.js";
import geminiRoute from "./routes/geminiRoute.js";

dotenv.config();

const app = express();

// Middlewares
app.use(express.json());

app.use(cookieParser());

app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true
}));

// Routes
app.use("/api/auth", userRoute);
app.use("/api/ai", geminiRoute);


// Create default admin
const createAdmin = async () => {

    try {

        if (!process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD) {
            console.warn("Skipping default admin creation: configure ADMIN_EMAIL and ADMIN_PASSWORD.");
            return;
        }

        const adminExists = await User.findOne({
            email: process.env.ADMIN_EMAIL
        });

        if (!adminExists) {

            const hashedPassword = await bcrypt.hash(
                process.env.ADMIN_PASSWORD,
                10
            );

            await User.create({
                name: "Admin",
                email: process.env.ADMIN_EMAIL,
                password: hashedPassword,
                role: "admin"
            });

            console.log("Default Admin Created Successfully");

        } else {
            console.log("Admin Account Already Exists");
        }

    } catch (error) {
        console.log("Admin Creation Failed:", error.message);
        throw error;
    }

};


// Start server
const startServer = async () => {

    try {

        await connectDB();

        await createAdmin();

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.log("Server startup failed:", error.message);
        process.exit(1);
    }

};

startServer();
