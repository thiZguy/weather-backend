require('dotenv').config();
const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Use CORS to allow requests from the Angular frontend
app.use(cors());

const API_KEY = process.env.API_KEY;
const FORECAST_URL = 'https://api.openweathermap.org/data/2.5/forecast';


/**
 * Main endpoint to get weather data.
 * This now uses the free-tier "5 day / 3 hour" forecast API.
 * This single endpoint provides a 'list' of 40 3-hour forecast blocks.
 */
app.get('/api/weather/:city', async (req, res) => {
  const city = req.params.city;

  if (!city) {
    return res.status(400).send({ error: 'City name is required' });
  }

  try {
    const weatherResponse = await axios.get(FORECAST_URL, {
      params: {
        q: city,
        appid: API_KEY,
        units: 'metric',
      },
    });

    // Send the raw forecast data to the frontend.
    res.json(weatherResponse.data);

  } catch (error) {
    // Handle common API errors (like 404 Not Found)
    if (error.response && error.response.status === 404) {
      return res.status(404).send({ error: `City not found: ${city}` });
    }
    // Handle 401 Unauthorized (likely bad API key)
    if (error.response && error.response.status === 401) {
       console.error('Auth error: Invalid API Key or not subscribed to service.');
       return res.status(401).send({ error: 'Invalid API Key' });
    }
    
    console.error('Error fetching weather data:', error.message);
    res.status(500).send({ error: 'Failed to fetch weather data' });
  }
});

app.listen(PORT, () => {
  console.log(`Weather backend server running on http://localhost:${PORT}`);
});