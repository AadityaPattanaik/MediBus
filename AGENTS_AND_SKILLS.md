# AGENTS_AND_SKILLS

## Project

**MediBus** is an AI-powered healthcare platform developed for the **Deploy or Die – GDG on Campus KIIT Hackathon**.

The application demonstrates an Agent-Driven Development Lifecycle (ADLC) where specialized AI agents assist users while ensuring human approval for important healthcare decisions.

---

# Custom Agents

## 1. Symptom Analysis Agent

### Purpose

Analyze user symptoms using an LLM and generate structured healthcare guidance.

### Inputs

- Patient symptoms

### Outputs

- Possible condition
- Severity level
- Recommended care
- Recommended specialist
- Hospital recommendation

---

## 2. Emergency Detection Agent

### Purpose

Detect life-threatening symptoms before AI analysis.

### Rules

Checks for symptoms including:

- Chest pain
- Difficulty breathing
- Heart attack
- Stroke
- Heavy bleeding
- Seizure
- Poisoning
- Overdose

When detected:

- Skip normal AI flow
- Trigger emergency response
- Recommend immediate hospital visit

---

## 3. Hospital Recommendation Agent

### Purpose

Recommend nearby healthcare facilities.

### Inputs

- User location
- AI recommended speciality

### Outputs

- Nearby hospitals
- Google Maps navigation

---

## 4. Doctor Recommendation Agent

### Purpose

Suggest appropriate specialists based on AI analysis.

Examples:

- Cardiologist
- General Physician
- Neurologist
- Orthopedic
- Dermatologist

---

## 5. Inventory Management Agent

Vendor-side workflow.

Responsibilities:

- Monitor medicine inventory
- Detect low stock
- Add medicines
- Delete medicines
- Update stock

---

# Skills

## AI Analysis

Uses an LLM to:

- Interpret symptoms
- Estimate severity
- Recommend treatment guidance
- Suggest specialist

---

## Hospital Discovery

Uses:

- Browser Geolocation
- Google Maps API

Returns nearby:

- Hospitals
- Clinics
- Diagnostic Centers
- Pharmacies

---

## Medicine Search

Allows patients to:

- Search medicines
- Find nearby pharmacies
- View availability

---

## Doctor Discovery

Provides:

- Search
- Speciality filtering
- Consultation workflow

---

## Human Approval Skill

The AI **never executes healthcare decisions automatically**.

Human approval is required before:

- Following AI recommendations
- Visiting hospitals
- Consulting specialists

This demonstrates the Human-in-the-Loop workflow required by the hackathon.

---

# Agent Workflow

Patient

↓

Symptom Analysis Agent

↓

Emergency Detection

↓

Severity Classification

↓

Doctor/Hospital Recommendation

↓

Human Approval

↓

Final User Decision

---

# Future Agents

Potential future enhancements include:

- Appointment Scheduling Agent
- Ambulance Dispatch Agent
- Medical History Agent
- Follow-up Reminder Agent
- Insurance Verification Agent
- Prescription Verification Agent

---

# Technologies

Frontend

- React
- Axios
- React Router

Backend

- Node.js
- Express.js

AI

- Groq API (LLM)

Maps

- Google Maps API

---

# Compliance

The project follows the Agent-Driven Development Lifecycle (ADLC) by:

- Using specialized AI agents
- Maintaining human approval
- Providing transparent AI recommendations
- Keeping the user in control of healthcare decisions