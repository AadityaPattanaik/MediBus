# AI Agents Used in MediBus

## Overview

MediBus is built using an AI Agent architecture where different agents perform specialized healthcare tasks while maintaining human oversight.

---

# 1. Symptom Analysis Agent

Purpose:

Analyze user symptoms and generate healthcare guidance.

Responsibilities:

- Understand natural language symptoms
- Estimate severity
- Suggest possible conditions
- Recommend specialist
- Recommend care
- Trigger emergency detection

Input:

Patient symptom description

Output:

- Possible condition
- Severity
- Care recommendations
- Specialist recommendation

Human Approval:

Required before acting on recommendations.

---

# 2. Emergency Detection Agent

Purpose:

Detect life-threatening symptoms before AI analysis.

Keywords include:

- Chest pain
- Difficulty breathing
- Stroke
- Heart attack
- Heavy bleeding
- Poisoning
- Seizure

Output:

Immediate emergency warning.

Action:

Recommend nearest hospital immediately.

---

# 3. Hospital Recommendation Agent

Purpose:

Recommend nearby healthcare facilities.

Uses:

- Browser geolocation
- Google Maps API

Can recommend:

- Hospitals
- Clinics
- Diagnostic Centers
- Pharmacies

---

# 4. Doctor Recommendation Agent

Purpose:

Recommend appropriate specialists based on AI analysis.

Examples:

Cardiologist

Neurologist

Orthopedic

General Physician

Pulmonologist

Dermatologist

---

# 5. Medicine Search Agent

Purpose:

Help patients locate medicines.

Capabilities:

- Search medicine inventory
- Check availability
- View nearby pharmacies

---

# 6. Inventory Management Agent

Vendor-facing AI support.

Capabilities:

- Track medicine stock
- Detect low stock
- Update inventory
- Add medicines
- Remove medicines

---

# Human-in-the-Loop

MediBus never replaces professional healthcare.

Every recommendation requires:

- User acknowledgement
- Medical disclaimer
- Doctor consultation option
- Hospital recommendation

This satisfies the Human Approval requirement.

---

# Safety Features

- Emergency keyword detection
- Severity classification
- AI disclaimer
- Human approval
- Hospital recommendation
- Doctor recommendation

---

# Future AI Agents

Potential future agents include:

- Appointment Scheduling Agent
- Ambulance Dispatch Agent
- Medical Record Summarization Agent
- Prescription Verification Agent
- Follow-up Reminder Agent