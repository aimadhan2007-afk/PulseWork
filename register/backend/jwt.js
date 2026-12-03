
import jwt from "jsonwebtoken";
import { configDotenv } from "dotenv";

configDotenv();

const user = {
    id: "12345",
    name: "Madhan",
    email: "madhan@gmail.com"
};

async function generateToken(user) {

    // Get secret key from .env
    const secretKey = process.env.JWT_SECRET_KEY;

    // Generate JWT
    const token = jwt.sign(
        user,
        secretKey,
        { expiresIn: "1h" }
    );

    console.log("Generated JWT Token:", token);

    try {

        // Verify JWT
        const decoded = jwt.verify(token, secretKey);

        console.log("Decoded Token:", decoded);

    } catch (error) {

        console.error("Error verifying token:", error);

    }
}

generateToken(user).catch((error) => {
    console.error("Error generating JWT token:", error);
});
