import React, { useState } from "react";
import "./App.css";

const API_URL = "http://localhost:5000/weather";

function App() {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [error, setError] = useState("");

  const getWeather = async () => {
    try {
      const res = await fetch(`${API_URL}?city=${city}`);
      const data = await res.json();

      if (res.ok) {
        setWeatherData(data.current);
        setForecast(data.forecast);
        setError("");
      } else {
        setError(data.message || "Error fetching weather.");
        setWeatherData(null);
        setForecast([]);
      }
    } catch (err) {
      setError("Server error");
    }
  };

  return (
    <div className="app">
      <h1>Weather Forecast</h1>
      <input
        type="text"
        value={city}
        placeholder="Enter city name"
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={getWeather}>Get Weather</button>

      {error && <p className="error">{error}</p>}

      {weatherData && (
        <div className="weather-card">
          <h2>{weatherData.name}</h2>
          <p>{weatherData.weather[0].description}</p>
          <p>Temp: {Math.round(weatherData.main.temp)}°C</p>
          <p>Humidity: {weatherData.main.humidity}%</p>
        </div>
      )}

      {forecast.length > 0 && (
        <div className="forecast">
          <h3>5-Day Forecast</h3>
          <div className="forecast-cards">
            {forecast.map((day, i) => (
              <div key={i} className="forecast-card">
                <p>{day.date}</p>
                <p>{day.temp}°C</p>
                <p>{day.weather}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
