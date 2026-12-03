import express from "express";
import ai from "../config/gemini.js";

const router = express.Router();
router.get("/test", (res, req) => {
  res.send("AI routes successfully connected");
});

router.post("/summarize", async (req, res) => {
  try {
    const { task } = req.body;
    if(!task || typeof task !== "string") {
      return res.status(400).json({
        message: "Invalid input: 'task' is required and must be a string."
      });
    }
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: `Summarize the following text in 3 sentences: ${task}`,
    });
    const removespaces = response.trim();
    const space_length = response.slice();

    res.json({ summary: response.text});
  } catch (error) {
    console.error("Error summarizing text:", error);
    res.status(500).json({
      message: "An error occurred while summarizing the text.",
      error: "An error occurred while summarizing the text.",
    });
  }
});

export default router;
