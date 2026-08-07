const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config();

console.log("KEY:", process.env.GEMINI_API_KEY);

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function test() {
  const models = [
    "gemini-2.5-flash-lite",
    "gemini-2.5-pro",
    "gemini-2.0-flash",
    "gemini-2.0-flash-lite",
  ];

  for (const modelName of models) {
    try {
      console.log("\nTesting:", modelName);

      const model = genAI.getGenerativeModel({
        model: modelName,
      });

      const result = await model.generateContent("Hello");

      console.log("SUCCESS");
      console.log((await result.response).text());

      return;
    } catch (err) {
      console.log("FAILED");
      console.log(err.message);
    }
  }
}

test();