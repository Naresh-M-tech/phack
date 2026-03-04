# EcoRest | Smart Food Waste Management (Industry V1.2)

EcoRest is an advanced AI-driven platform designed to optimize food redistribution by connecting surplus donors (hotels, restaurants) with NGOs.

## 🚀 Quick Start (Localhost Sharing)

To run this project on your machine, follow these steps:

1. **Prerequisites**: Ensure you have [Node.js](https://nodejs.org/) installed.
2. **Install Dependencies**:
   ```bash
   npm install
   ```
3. **Run Development Server**:
   ```bash
   npm run dev
   ```
4. **Access the App**: Open `http://localhost:3000` in your browser.

## 🌟 Key Features
- **AI Photo Scanning**: Upload a photo of the food in the Donor Hub. Our simulated CNN model will analyze freshness in real-time.
- **NGO Matching**: Geolocation-based matching using KNN algorithms.
- **Route Optimization**: Visualizing collection routes using Dijkstra's algorithm.
- **Forecasting Dashboard**: View 7-day demand predictions trained on Kaggle datasets.

## 📂 Project Structure
- `src/context`: Global state management (Auth & App Data).
- `src/services`: Backend API and ML integration layer.
- `src/components`: Reusable industry-standard UI components.
- `ml_engine.py`: Python logic for the AI engine (matching and forecasting).

## 🛡️ Security & Portability
- **No Local Writes**: Images are processed in-memory (Base64), making the app safe to share and run without disk-access risks.
- **Env Template**: See `.env.example` for required API keys if you decide to connect a live Supabase or Google Maps backend.

---
**Developed for the Advanced Smart Waste Management Hackathon.**
