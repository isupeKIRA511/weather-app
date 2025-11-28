import React, { useState } from "react";

const weatherCodeToText = (code) => {
  const map = {
    0: "Clear Sky",
    1: "Mainly Clear",
    2: "Partly Cloudy",
    3: "Overcast",
    45: "Fog",
    48: "Rime Fog",
    51: "Light Drizzle",
    53: "Drizzle",
    55: "Heavy Drizzle",
    61: "Light Rain",
    63: "Rain",
    65: "Heavy Rain",
    71: "Snow",
    80: "Light Showers",
    81: "Rain Showers",
    82: "Heavy Showers",
    95: "Thunderstorm",
    96: "Thunderstorm + Hail",
  };
  return map[code] || "Unknown Weather";
};

const getWeatherIcon = (code, isDay) => {
  const night = isDay === 0;
  if (night) {
    if (code === 0) return "🌙";
    if (code < 3) return "🌙☁️";
    if (code < 60) return "🌫️";
    if (code < 70) return "🌧️";
    return "⛈️";
  } else {
    if (code === 0) return "☀️";
    if (code < 3) return "⛅";
    if (code < 60) return "🌫️";
    if (code < 70) return "🌧️";
    return "⛈️";
  }
};

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [darkMode, setDarkMode] = useState(false); 

  async function handleSearch(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
          city
        )}&count=1`
      );
      const geoData = await geoRes.json();

      if (!geoData.results || geoData.results.length === 0) {
        throw new Error("City not found");
      }

      const { latitude, longitude, name, country } = geoData.results[0];

      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&timezone=auto`
      );
      const weatherData = await weatherRes.json();

      const cw = weatherData.current_weather;

      setWeather({
        location: name + ", " + country,
        temp: cw.temperature,
        code: cw.weathercode,
        isDay: cw.is_day,
      });
    } catch (err) {
      setError(err.message || "Something went wrong");
    }

    setLoading(false);
  }

  return (
    <div className={`${darkMode ? "bg-gray-900" : "bg-gradient-to-br from-indigo-700 via-blue-600 to-sky-400"} min-h-screen flex items-center justify-center p-6 transition-all duration-500`}>

      <div className={`w-full max-w-sm ${darkMode ? "bg-gray-800/70 border-gray-700" : "bg-white/10 border-white/20"} backdrop-blur-2xl p-8 rounded-3xl shadow-2xl transition-colors duration-500`}>

        <div className="flex justify-end mb-4">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`px-3 py-1 rounded-full text-sm font-semibold transition ${darkMode ? "bg-yellow-400 text-gray-900" : "bg-gray-800 text-white"}`}
          >
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </div>

        <h1 className={`${darkMode ? "text-white" : "text-white"} text-4xl font-extrabold text-center drop-shadow mb-8 tracking-wide`}>
          Weather App
        </h1>

        <form
          onSubmit={handleSearch}
          className={`flex items-center ${darkMode ? "bg-gray-700/50" : "bg-white/20"} rounded-2xl p-3 shadow-inner transition-colors duration-500`}
        >
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city name..."
            className="flex-1 bg-transparent outline-none px-2 text-white placeholder-white/60"
          />
          <button className={`${darkMode ? "bg-yellow-400 text-gray-900 hover:bg-yellow-500" : "bg-white/50 text-indigo-800 hover:bg-white/70"} px-5 py-2 rounded-xl font-bold shadow transition-colors duration-300`}>
            Go
          </button>
        </form>

        {loading && (
          <p className="text-center mt-6 text-lg animate-pulse text-white">Loading...</p>
        )}

        {error && (
          <p className="text-center mt-6 font-semibold text-red-400">{error}</p>
        )}
        {weather && !loading && !error && (
          <div className="text-center mt-10 animate-fadeIn">

            <h2 className={`${darkMode ? "text-white" : "text-white"} text-2xl font-bold drop-shadow mb-2`}>
              {weather.location}
            </h2>

            <div className="text-7xl drop-shadow-lg mb-3">
              {getWeatherIcon(weather.code, weather.isDay)}
            </div>

            <p className="text-6xl font-extrabold drop-shadow text-white mb-1">
              {weather.temp}°C
            </p>

            <p className="text-lg tracking-wide text-white/90">
              {weatherCodeToText(weather.code)}
            </p>
          </div>
        )}

        <p className="text-center mt-8 text-white/60 text-xs">
          Powered by isupeKIRA
        </p>
      </div>
    </div>
  );
}
