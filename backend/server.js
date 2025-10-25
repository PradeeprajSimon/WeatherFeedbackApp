const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const cors = require('cors');

// Fix fetch for node-fetch v3+
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

// =======================
// Weather API Route
// =======================
app.get('/weather/:city', async (req, res) => {
    const city = req.params.city;
    const API_KEY = 'a6a9e1ea7f2ba2beecd02b1045386270'; // <-- Your OpenWeatherMap API key
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;

    try {
        const response = await fetch(url);
        const data = await response.json();
        console.log('API response:', data); // Debug

        if (data.cod !== 200) {
            return res.status(404).json({ message: "City not found" });
        }

        res.json(data);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: err.message });
    }
});

// =======================
// Feedback API Routes
// =======================
app.get('/feedback', (req, res) => {
    const feedback = JSON.parse(fs.readFileSync('backend/feedback.json', 'utf-8'));
    res.json(feedback);
});

app.post('/feedback', (req, res) => {
    const feedback = JSON.parse(fs.readFileSync('backend/feedback.json', 'utf-8'));
    const newFeedback = req.body;
    feedback.push(newFeedback);
    fs.writeFileSync('backend/feedback.json', JSON.stringify(feedback, null, 2));
    res.json({ message: "Feedback submitted successfully!" });
});

// =======================
// Start server
// =======================
console.log("Starting backend server...");
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
