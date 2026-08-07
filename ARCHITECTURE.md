# MediBus Architecture

## Overview

MediBus is an AI-powered healthcare platform built using a client-server architecture. It assists patients with symptom analysis, hospital discovery, medicine search, doctor consultation, and pharmacy inventory management.

---

# System Architecture

```
                +--------------------+
                |      React UI      |
                |     (Frontend)     |
                +---------+----------+
                          |
                    HTTP Requests
                          |
                          v
                +--------------------+
                |   Express Server   |
                |    REST APIs       |
                +---------+----------+
                          |
        -----------------------------------------
        |            |            |             |
        |            |            |             |
        v            v            v             v
 AI Service    Hospital API   Medicine API   Doctor API
        |
        v
   OpenAI / Gemini

```

---

# Frontend

Technology:

- React
- React Router
- Axios
- CSS

Modules:

- Home
- AI Assistant
- Hospitals
- Doctors
- Medicine Portal

---

# Backend

Technology:

- Node.js
- Express.js

Modules:

- AI Controller
- Hospital Controller
- Medicine Controller

REST APIs expose data to the frontend.

---

# AI Pipeline

1. User enters symptoms.
2. Symptoms are checked for emergency keywords.
3. AI model analyzes symptoms.
4. AI returns:
   - Possible condition
   - Severity
   - Recommended care
   - Specialist
   - Disclaimer
5. Human approval is required.
6. User may consult a doctor or nearby hospital.

---

# Human-in-the-Loop

The AI never makes autonomous medical decisions.

Human oversight includes:

- User acknowledgement
- Doctor consultation
- Hospital recommendation
- Medical disclaimer

This satisfies the Human Approval requirement of the hackathon.

---

# Medicine Module

Patient:

- Search medicines
- View availability

Vendor:

- Add medicine
- Update inventory
- Delete medicines
- Low stock indication

---

# Hospital Module

Uses browser geolocation.

Provides:

- Nearby hospitals
- Clinics
- Pharmacies
- Diagnostics

Maps integration enables navigation.

---

# Doctor Module

Provides:

- Search by specialization
- Consultation interface
- Appointment booking UI

---

# AI Safety

Safety mechanisms implemented:

- Emergency keyword detection
- Severity classification
- Human approval checkpoint
- Medical disclaimer
- Hospital recommendation
- Doctor consultation

---

# Scalability

Future enhancements include:

- Authentication
- MongoDB persistence
- Video consultation
- Ambulance tracking
- Electronic Health Records
- Online payments
- Notifications