const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// API Route
app.post('/api/chat', async (req, res) => {
    const { messages, thinkingMode } = req.body;

    if (!messages) {
        return res.status(400).json({ error: "Messages are required" });
    }

    try {
        // Sarvam-M API Endpoint
        const response = await axios.post(
            'https://api.sarvam.ai/v1/chat/completions',
            {
                model: "sarvam-m", // The specific model name
                messages: messages,
                temperature: thinkingMode ? 0.5 : 0.2, // Higher temp recommended for thinking mode
                // reasoning_effort enables the "thinking" capabilities of Sarvam-M
                ...(thinkingMode && { reasoning_effort: "medium" }) 
            },
            {
                headers: {
                    'Content-Type': 'application/json',
                    // Note: Sarvam uses 'api-subscription-key', not standard 'Authorization'
                    'api-subscription-key': process.env.SARVAM_API_KEY 
                }
            }
        );

        // Send back the model's reply
        res.json(response.data);

    } catch (error) {
        console.error("Error calling Sarvam API:", error.response ? error.response.data : error.message);
        res.status(500).json({ error: "Failed to fetch response from Sarvam AI" });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});