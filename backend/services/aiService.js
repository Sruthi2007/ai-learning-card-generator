const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY
);

async function generateCards(topic) {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-2.0-flash",
    });

    const prompt = `
Generate exactly 3 learning cards about "${topic}".

Return ONLY valid JSON.

[
  {
    "title": "",
    "concept": "",
    "funFact": ""
  },
  {
    "title": "",
    "concept": "",
    "funFact": ""
  },
  {
    "title": "",
    "concept": "",
    "funFact": ""
  }
]
`;

    const result = await model.generateContent(prompt);

    let text = result.response.text();

    text = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    return JSON.parse(text);

  } catch (error) {

    console.log("Gemini Error:", error.message);

    // Fallback cards for demo
    return [
      {
        title: `${topic} - Introduction`,
        concept: `${topic} is an important subject that helps us understand fundamental concepts.`,
        funFact: `Many students learn ${topic} as part of their education.`,
      },
      {
        title: `${topic} - Core Concepts`,
        concept: `Understanding the key principles of ${topic} helps build strong foundations.`,
        funFact: `${topic} has applications in real-world scenarios.`,
      },
      {
        title: `${topic} - Advanced Learning`,
        concept: `Advanced topics in ${topic} help solve complex problems.`,
        funFact: `${topic} continues to evolve with new discoveries.`,
      },
    ];
  }
}

module.exports = generateCards;