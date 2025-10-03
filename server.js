// server.js (Corrected for Reliable .env Loading)

import 'dotenv/config'; // <-- NEW: Uses the module's side effect to load .env immediately
import { GoogleGenAI } from "@google/genai";
import express from 'express';
import cors from 'cors';

// -------------------------------------------------------------------
// 🛑 CRITICAL CHANGE: Key is read from environment variable!
const GEMINI_API_KEY = process.env.GEMINI_API_KEY; 
// -------------------------------------------------------------------

// Check the key immediately after loading the environment variables
if (!GEMINI_API_KEY) {
    console.error("FATAL ERROR: GEMINI_API_KEY environment variable is not set. Please ensure the key is correctly set in your .env file.");
    process.exit(1);
}

const ai = new GoogleGenAI(GEMINI_API_KEY);

const app = express();
const PORT = 3000;

// IMPORTANT: Allow your Vite app (running on a different port, e.g., 5173) to call this server.
app.use(cors({ origin: 'http://localhost:5173' })); 
app.use(express.json());

// --- AI Chat Endpoint ---
app.post('/api/chat', async (req, res) => {
    const { prompt } = req.body;

    if (!prompt) {
        return res.status(400).json({ error: 'Prompt is required.' });
    }

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash', 
            contents: [{ role: "user", parts: [{ text: prompt }] }],
        });

        res.json({ text: response.text });

    } catch (error) {
        console.error("Gemini API Error:", error);
        res.status(500).json({ error: 'Failed to get response from AI model.' });
    }
});

app.listen(PORT, () => {
    console.log(`✅ Gemini Local Proxy running at http://localhost:${PORT}`);
});