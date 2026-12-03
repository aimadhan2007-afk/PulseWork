
import express from "express";
import cookieParser from "cookie-parser";

const app = express();

app.use(cookieParser());

// SET COOKIE
app.get("/set-cookie", (req, res) => {

    res.cookie("myCookie", "Madhan", {
        httpOnly: true,
        maxAge: 3600000
    });

    res.send("Cookie has been set!");
});


// GET COOKIE
app.get("/get-cookie", (req, res) => {

    const cookieValue = req.cookies.myCookie;

    res.send(`Cookie Value: ${cookieValue}`);
});


// DELETE COOKIE
app.get("/delete-cookie", (req, res) => {

    res.clearCookie("myCookie");

    res.send("Cookie has been deleted!");
});


// START SERVER
app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
});
