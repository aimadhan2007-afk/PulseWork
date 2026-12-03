
import bcrypt from "bcrypt";

const password = "Hello@123";

async function hashPassword(password) {

    // Number of salt rounds
    const saltRounds = 10;

    // Hash the password
    const hashedPassword = await bcrypt.hash(
        password,
        saltRounds
    );

    console.log("Original Password:", password);
    console.log("Hashed Password:", hashedPassword);

    // Compare correct password
    const isMatch = await bcrypt.compare(
        password,
        hashedPassword
    );

    console.log("Password Match:", isMatch);

    // Compare wrong password
    const isWrongMatch = await bcrypt.compare(
        "wrongPassword123",
        hashedPassword
    );

    console.log("Wrong Password Match:", isWrongMatch);
}

hashPassword(password).catch((error) => {
    console.error("Error hashing password:", error);
});
