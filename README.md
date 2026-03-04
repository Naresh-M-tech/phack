# EcoRest | Smart Food Waste Management (Industry V1.2)

EcoRest is an advanced AI-driven platform designed to optimize food redistribution by connecting surplus donors (hotels, restaurants) with NGOs.

## 🚀 Quick Start (Localhost Sharing)

To run this project on your machine, follow these steps:

1. **Prerequisites**: Ensure you have [Node.js](https://nodejs.org/) installed (**Version 18.0.0 or higher**).
2. **Install Dependencies**:
   ```bash
   npm install
   ```
   *(If you're on a different computer, **do NOT copy the `node_modules` folder**. Just copy the files, and then run `npm install` there.)*
3. **Run Development Server**:
   ```bash
   npm run dev
   ```
4. **Access the App**: Open `http://localhost:5173` or the URL shown in your terminal.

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
## 🛠️ Troubleshooting `npm install` Errors

If your friends see an error when running `npm install` on their system, it's usually because:
1. **Node.js Version**: They need Node.js **18 or higher**. Check with `node -v`.
2. **Binary Mismatch**: If you shared the `node_modules` folder, delete it and run `npm install` again.
3. **Cache Issue**: Try running `npm cache clean --force` followed by `npm install`.
4. **Platform Errors**: If they see an "esbuild" error, run `npm install --platform=YOUR_OS` (e.g., `npm install --platform=darwin` for Mac).

---
**Developed for the Advanced Smart Waste Management Hackathon.**
