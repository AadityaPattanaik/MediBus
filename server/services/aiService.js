const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

async function analyzeSymptoms(symptoms) {
  try {
    const prompt = `
You are an experienced AI Medical Assistant.

Analyze these symptoms:

"${symptoms}"

Return ONLY valid JSON in exactly this format:

{
  "condition": "",
  "severity": "low",
  "recommendedCare": [],
  "medicines": [],
  "doctorVisit": "",
  "hospitalNeeded": false,
  "speciality": "",
  "disclaimer": "This is not a medical diagnosis. Please consult a licensed healthcare professional."
}

Rules:

- severity must be one of:
  low
  medium
  high
  emergency

- recommendedCare should contain 3 to 5 short bullet points.

- medicines should ONLY contain common over-the-counter medicines when appropriate.

Examples:
Paracetamol
Ibuprofen
Cetirizine
ORS
Antacid
Vitamin C

- Never recommend antibiotics, steroids, opioids, or prescription medicines.

- If severity is HIGH or EMERGENCY, medicines must be an empty array.

- doctorVisit should be:
  "Not required"
  "Within 2-3 days"
  "Within 24 hours"
  "Immediately"

- hospitalNeeded should be true if severity is high or emergency.

- speciality should recommend the most appropriate doctor.

Return ONLY valid JSON.
No markdown.
No explanation.
`;

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.2,
    });

    const text = completion.choices[0].message.content.trim();

    const cleaned = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    return JSON.parse(cleaned);
  } catch (err) {
    console.error(err);

    return {
      condition: "Unable to analyze symptoms",
      severity: "low",
      recommendedCare: [],
      medicines: [],
      doctorVisit: "",
      hospitalNeeded: false,
      speciality: "",
      disclaimer:
        "This is not a medical diagnosis. Please consult a licensed healthcare professional.",
    };
  }
}

module.exports = {
  analyzeSymptoms,
};