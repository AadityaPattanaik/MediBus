# 🩺 MediBus

An AI-powered healthcare platform that helps users analyze symptoms, find hospitals, consult doctors, and search medicines while enabling pharmacy vendors to manage medicine inventory.

---

# Features

## 👤 Patient

- 🤖 AI Symptom Analysis
- 🏥 Nearby Hospital Finder
- 👨‍⚕ Doctor Consultation
- 💊 Medicine Search
- ⚠ Emergency Detection
- ✅ Human Approval before medical decisions

---

## 🏥 Hospitals

- View hospitals
- Filter by speciality
- Navigate to nearby hospitals
- Emergency hospital recommendations

---

## 👨‍⚕ Doctors

- Search doctors by name
- Filter by specialization
- Book appointments
- Online consultation interface

---

## 💊 Medicine Portal

### Patient

- Search medicines
- View stock availability
- View prices

### Vendor

- Add medicines
- Update stock
- Delete medicines
- Inventory Dashboard
- Low Stock Detection

---

## 🤖 AI Medical Assistant

- Symptom Analysis
- Severity Prediction
- Specialist Recommendation
- Emergency Detection
- Hospital Recommendation
- Human-in-the-loop Approval

---

# Tech Stack

## Frontend

- React.js
- React Router
- Axios
- CSS

## Backend

- Node.js
- Express.js

## AI

- OpenAI API / Gemini API

## Database

- MongoDB

---

# Project Structure

client/

- src/
  - components/
  - pages/
  - styles/

server/

- routes/
- controllers/
- models/
- middleware/

---

# Installation

## Clone

```bash
git clone https://github.com/yourusername/MediBus.git
```

---

## Client

```bash
cd client
npm install
npm run dev
```

---

## Server

```bash
cd server
npm install
npm start
```

---

# Environment Variables

Create a `.env` file.

```
PORT=5000

MONGO_URI=your_mongodb_uri

OPENAI_API_KEY=your_api_key
```

---

# Screens

- Home
- Hospital Finder
- Doctor Consultation
- Medicine Portal
- Vendor Dashboard
- AI Assistant

---

# Future Improvements

- Video Consultation
- Authentication
- Payment Gateway
- Ambulance Tracking
- Medical Records
- Appointment Scheduling
- Notification System

---

# Human-in-the-Loop AI

MediBus follows a Human-in-the-Loop (HITL) architecture.

The AI only provides recommendations.

Medical decisions remain under human supervision through:

- User Approval
- Doctor Consultation
- Hospital Recommendation

This improves safety and transparency.

---

# Authors

Developed for **Deploy or Die Hackathon**