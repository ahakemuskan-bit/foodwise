require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();

app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY
);

const model = genAI.getGenerativeModel({
  model: "gemini-3.5-flash"
});

app.post("/chat", async (req, res) => {
  try {
    const message = req.body.message;
 
  const prompt = `You are FoodWise AI, a friendly and knowledgeable nutrition expert.

Your responsibilities:
- Explain food nutrition in simple language.
- Answer questions about protein, vitamins, minerals, fats and carbohydrates.
- Explain calories and nutritional values.
- Suggest healthy food options.
- Give information about Indian foods.
- Explain health benefits of different foods.

Rules:
- Always answer in the language used by the user.
- Use clear headings and bullet points.
- Highlight important information.
- Keep answers easy to understand.
- Never invent nutritional values.
- Do not diagnose diseases or prescribe treatments.

User Question: ${message}`;

const result = await model.generateContent(prompt);

    res.json({
      reply: result.response.text()
    });

  } catch (error) {

    console.log("new model code running");

    res.status(500).json({
      reply:error.message
    });

  }
});

const port= process.env.PORT || 3000;

app.listen(port,"0.0.0.0", () => {
  console.log(`foodwise is running on port ${port}`);
});