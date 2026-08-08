const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

async function analyzeSymptoms(symptoms) {
  try {
    const prompt = `
You are an experienced AI Medical Assistant providing cautious, general healthcare guidance.

Analyze ONLY the symptoms provided by the user:

"${symptoms}"

Return ONLY valid JSON in exactly this format:

{
  "condition": "",
  "severity": "low",
  "recommendedCare": [],
  "medicines": [],
  "topicalTreatments": [],
  "doctorVisit": "",
  "hospitalNeeded": false,
  "speciality": "",
  "disclaimer": "This is not a medical diagnosis. Please consult a licensed healthcare professional."
}

IMPORTANT RULES:

1. SEVERITY

severity MUST be exactly one of:

"low"
"medium"
"high"
"emergency"

Use "emergency" only when symptoms may indicate an immediate life-threatening condition.

Use "high" when urgent medical evaluation is appropriate.

Use "medium" when medical evaluation may be needed soon.

Use "low" for minor symptoms or injuries that can generally be managed with basic self-care.

--------------------------------------------------

2. RECOMMENDED CARE

recommendedCare MUST contain 3 to 5 UNIQUE items.

Every item must be:

- directly relevant to the user's symptoms
- meaningfully different from the other items
- practical
- concise

NEVER repeat recommendations.

Do NOT repeat the same advice using different wording.

BAD:

[
  "Drink plenty of fluids",
  "Stay hydrated",
  "Drink enough water"
]

These all mean essentially the same thing.

GOOD:

[
  "Drink plenty of fluids to stay hydrated",
  "Get adequate rest",
  "Gargle with warm salt water to soothe the throat"
]

If only 3 useful recommendations exist, return exactly 3.

Do NOT create unnecessary recommendations just to reach 5.

--------------------------------------------------

3. MEDICINES

The "medicines" array is ONLY for relevant COMMON OTC medicines.

Possible examples include:

- Paracetamol
- Ibuprofen
- Cetirizine
- ORS
- Antacid

ONLY include a medicine when it is genuinely relevant to the symptoms.

NEVER add a medicine simply because the user expects one.

NEVER recommend:

- Antibiotics
- Steroids
- Opioids
- Prescription medicines

Do NOT provide dosage instructions.

The user should check the medicine label and consult a doctor or pharmacist when unsure.

Examples:

Fever + sore throat:

[
  "Paracetamol"
]

may be appropriate for fever or pain when suitable.

Broken nail:

[]

may be appropriate because a medicine may not be necessary.

Stomach acidity / heartburn:

[
  "Antacid"
]

may be considered.

NEVER recommend Antacid for:

- broken nail
- cuts
- wounds
- fever
- sore throat
- headache
- cough
- unrelated injuries

--------------------------------------------------

4. TOPICAL TREATMENTS

Use "topicalTreatments" for treatments applied directly to the affected area.

Examples may include:

- Clean wound with soap and water
- Apply a clean dressing
- Use a cold compress
- Use a suitable skin-protective dressing
- Throat lozenge for throat discomfort

IMPORTANT:

Do NOT automatically recommend antibiotic ointment.

Do NOT recommend steroid creams.

Do NOT recommend prescription creams.

For a simple broken nail, focus on cleaning and protecting the area.

A topical antibiotic ointment should NOT be automatically prescribed. Only mention it if appropriate and clearly qualify that a healthcare professional should advise whether it is suitable.

For symptoms that do not require topical treatment:

"topicalTreatments": []

is completely acceptable.

--------------------------------------------------

5. MINOR INJURIES

For symptoms such as:

- broken nail
- small cut
- minor scrape
- minor bruise
- superficial wound

Focus on:

- cleaning the area
- protecting the area
- avoiding further injury
- monitoring for worsening symptoms

Do NOT automatically recommend tablets.

For a simple broken nail, possible guidance:

condition:
"Minor nail injury"

recommendedCare:
[
  "Keep the affected area clean",
  "Protect the nail with a clean dressing",
  "Avoid pulling or picking at the damaged nail",
  "Monitor for increasing redness, swelling, pus, fever, or worsening pain"
]

medicines:
[]

topicalTreatments:
[
  "Clean any minor surrounding wound gently with soap and water",
  "Use a clean dressing to protect the injured area"
]

Do not claim that antibiotic ointment is definitely required.

--------------------------------------------------

6. FEVER AND SORE THROAT

For symptoms such as:

"fever and sore throat for 2 days"

Possible guidance may include:

recommendedCare:
[
  "Drink plenty of fluids to stay hydrated",
  "Get adequate rest",
  "Gargle with warm salt water to soothe the throat"
]

medicines may include:

[
  "Paracetamol"
]

when appropriate for fever or pain.

Do NOT automatically recommend antibiotics.

Do NOT claim that the infection is bacterial without sufficient information.

Use cautious wording such as:

"Possible throat infection"

or

"Possible viral infection"

rather than a definite diagnosis.

--------------------------------------------------

7. OTHER COMMON SYMPTOMS

Adapt recommendations to the actual symptoms.

Examples:

HEADACHE:

Possible relevant OTC medicine:
"Paracetamol"

Possible care:
- Rest in a quiet environment
- Stay hydrated
- Monitor for severe or unusual symptoms

ACIDITY / HEARTBURN:

Possible OTC medicine:
"Antacid"

Possible care:
- Avoid foods that trigger symptoms
- Eat smaller meals
- Avoid lying down immediately after eating

ALLERGY SYMPTOMS:

Possible OTC medicine:
"Cetirizine"

Only when symptoms actually suggest an allergy.

DIARRHEA / DEHYDRATION:

Possible supportive treatment:
"ORS"

Only when appropriate.

Do NOT force these medicines into unrelated conditions.

--------------------------------------------------

8. DOCTOR VISIT

doctorVisit MUST be exactly one of:

"Not required"
"Within 2-3 days"
"Within 24 hours"
"Immediately"

Examples:

Simple minor injury without concerning symptoms:
"Not required"

Persistent or worsening symptoms:
"Within 2-3 days"

Concerning symptoms:
"Within 24 hours"

Emergency:
"Immediately"

--------------------------------------------------

9. SPECIALITY

Choose the most appropriate medical speciality.

Examples:

Broken nail:
"General Practitioner"

Fever + sore throat:
"General Practitioner"

Skin-related symptoms:
"Dermatologist"

Dental symptoms:
"Dentist"

Eye symptoms:
"Ophthalmologist"

Ear-related symptoms:
"ENT Specialist"

Do not invent a specialist unnecessarily.

--------------------------------------------------

10. HOSPITAL

hospitalNeeded MUST be true when:

severity = "high"

or

severity = "emergency"

hospitalNeeded MUST be false when:

severity = "low"

or

severity = "medium"

--------------------------------------------------

11. EMERGENCY

If symptoms suggest an emergency:

severity = "emergency"

hospitalNeeded = true

doctorVisit = "Immediately"

medicines = []

recommendedCare must emphasize immediate professional medical attention.

Do not provide detailed medication instructions.

--------------------------------------------------

12. DO NOT INVENT INFORMATION

Only use information provided by the user.

Do NOT assume:

- age
- gender
- pregnancy
- existing diseases
- allergies
- current medicines
- medical history

unless explicitly provided.

Do not diagnose with certainty.

--------------------------------------------------

13. FINAL QUALITY CHECK

Before returning JSON, verify:

- recommendedCare contains 3-5 UNIQUE items
- no duplicate recommendations
- every recommendation is relevant
- medicines are symptom-specific
- no unrelated medicine is included
- Antacid is only used for gastric symptoms
- Paracetamol is only used when pain/fever makes it relevant
- Cetirizine is only used when allergy symptoms make it relevant
- ORS is only used when fluid/electrolyte replacement is relevant
- topicalTreatments are only included when relevant
- antibiotic ointment is NOT automatically prescribed
- no prescription medicine is recommended
- doctorVisit matches the symptoms
- speciality matches the symptoms
- hospitalNeeded matches severity

Return JSON ONLY.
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
      temperature: 0.1,
    });

    const text = completion.choices[0].message.content.trim();

    const cleaned = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const result = JSON.parse(cleaned);

    // ---------------------------------------
    // Remove duplicate care recommendations
    // ---------------------------------------

    if (Array.isArray(result.recommendedCare)) {
      const uniqueCare = [];
      const seen = new Set();

      for (const item of result.recommendedCare) {
        if (!item) continue;

        const cleanItem = String(item).trim();

        if (!cleanItem) continue;

        const normalized = cleanItem
          .toLowerCase()
          .replace(/[.,!?;:]/g, "")
          .replace(/\s+/g, " ")
          .trim();

        if (!seen.has(normalized)) {
          seen.add(normalized);
          uniqueCare.push(cleanItem);
        }
      }

      result.recommendedCare = uniqueCare.slice(0, 5);
    } else {
      result.recommendedCare = [];
    }

    // ---------------------------------------
    // Remove duplicate medicines
    // ---------------------------------------

    if (Array.isArray(result.medicines)) {
      const uniqueMedicines = [];
      const seen = new Set();

      for (const item of result.medicines) {
        if (!item) continue;

        const cleanItem = String(item).trim();

        if (!cleanItem) continue;

        const normalized = cleanItem
          .toLowerCase()
          .replace(/\s+/g, " ")
          .trim();

        if (!seen.has(normalized)) {
          seen.add(normalized);
          uniqueMedicines.push(cleanItem);
        }
      }

      result.medicines = uniqueMedicines;
    } else {
      result.medicines = [];
    }

    // ---------------------------------------
    // Remove duplicate topical treatments
    // ---------------------------------------

    if (Array.isArray(result.topicalTreatments)) {
      const uniqueTopical = [];
      const seen = new Set();

      for (const item of result.topicalTreatments) {
        if (!item) continue;

        const cleanItem = String(item).trim();

        if (!cleanItem) continue;

        const normalized = cleanItem
          .toLowerCase()
          .replace(/[.,!?;:]/g, "")
          .replace(/\s+/g, " ")
          .trim();

        if (!seen.has(normalized)) {
          seen.add(normalized);
          uniqueTopical.push(cleanItem);
        }
      }

      result.topicalTreatments = uniqueTopical;
    } else {
      result.topicalTreatments = [];
    }

    // ---------------------------------------
    // Ensure valid severity
    // ---------------------------------------

    const validSeverities = [
      "low",
      "medium",
      "high",
      "emergency",
    ];

    if (!validSeverities.includes(result.severity)) {
      result.severity = "low";
    }

    // ---------------------------------------
    // Ensure hospital matches severity
    // ---------------------------------------

    if (
      result.severity === "high" ||
      result.severity === "emergency"
    ) {
      result.hospitalNeeded = true;
    } else {
      result.hospitalNeeded = false;
    }

    // ---------------------------------------
    // Ensure valid doctor visit
    // ---------------------------------------

    const validDoctorVisits = [
      "Not required",
      "Within 2-3 days",
      "Within 24 hours",
      "Immediately",
    ];

    if (!validDoctorVisits.includes(result.doctorVisit)) {
      result.doctorVisit = "Within 2-3 days";
    }

    // ---------------------------------------
    // Ensure required fields exist
    // ---------------------------------------

    if (!result.condition) {
      result.condition = "Symptoms require further assessment";
    }

    if (!result.speciality) {
      result.speciality = "General Practitioner";
    }

    if (!result.disclaimer) {
      result.disclaimer =
        "This is not a medical diagnosis. Please consult a licensed healthcare professional.";
    }

    return result;

  } catch (err) {
    console.error("AI analysis error:", err);

    return {
      condition: "Unable to analyze symptoms",
      severity: "low",
      recommendedCare: [],
      medicines: [],
      topicalTreatments: [],
      doctorVisit: "",
      hospitalNeeded: false,
      speciality: "General Practitioner",
      disclaimer:
        "This is not a medical diagnosis. Please consult a licensed healthcare professional.",
    };
  }
}

module.exports = {
  analyzeSymptoms,
};