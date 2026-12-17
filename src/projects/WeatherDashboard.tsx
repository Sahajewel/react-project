import { useEffect, useState, type SubmitEvent } from "react";
import { motion, AnimatePresence } from "motion/react";

import type { GeoLocation, WeatherResponse } from "../types/weather";

// Weather code থেকে Weather Condition বের করা
function getWeatherInfo(code: number) {
  if (code === 0) return { label: "Clear Sky", icon: "☀️" };
  if (code <= 3) return { label: "Partly Cloudy", icon: "⛅" };
  if (code <= 48) return { label: "Foggy", icon: "🌫️" };
  if (code <= 57) return { label: "Drizzle", icon: "🌦️" };
  if (code <= 67) return { label: "Rain", icon: "🌧️" };
  if (code <= 77) return { label: "Snow", icon: "❄️" };
  if (code <= 82) return { label: "Rain Showers", icon: "🌧️" };
  if (code <= 86) return { label: "Snow Showers", icon: "🌨️" };
  if (code <= 99) return { label: "Thunderstorm", icon: "⛈️" };

  return { label: "Unknown", icon: "🌡️" };
}

// API থেকে City খুঁজে বের করা
async function getCity(city: string): Promise<GeoLocation> {
  const params = new URLSearchParams({
    name: city,
    count: "5",
    language: "en",
    format: "json",
  });

  const response = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?${params}`,
  );

  if (!response.ok) {
    throw new Error("Could not search for this city.");
  }

  const data: { results?: GeoLocation[] } = await response.json();

  if (!data.results || data.results.length === 0) {
    throw new Error("City not found. Please try another city.");
  }

  return data.results[0];
}

// Weather API থেকে Data আনা
async function getWeather(
  latitude: number,
  longitude: number,
): Promise<WeatherResponse> {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current:
      "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m",
    daily: "weather_code,temperature_2m_max,temperature_2m_min",
    timezone: "auto",
    forecast_days: "7",
  });

  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?${params}`,
  );

  if (!response.ok) {
    throw new Error("Could not load weather data.");
  }

  return response.json() as Promise<WeatherResponse>;
}

export default function WeatherDashboard() {
  const [city, setCity] = useState("Saitama");
  const [cityInput, setCityInput] = useState("Saitama");

  const [weather, setWeather] = useState<WeatherResponse | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // City অনুযায়ী Weather Load করা
  const fetchWeather = async (cityName: string): Promise<void> => {
    try {
      setLoading(true);
      setError("");

      const location = await getCity(cityName);

      const weatherData = await getWeather(
        location.latitude,
        location.longitude,
      );

      setCity(`${location.name}, ${location.country}`);
      setWeather(weatherData);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  // প্রথমবার Dashboard Load হলে Saitama Weather দেখাবে
  useEffect(() => {
    void fetchWeather("Saitama");
  }, []);

  // Search Form
  const handleSearch = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!cityInput.trim()) return;

    void fetchWeather(cityInput.trim());
  };

  const current = weather?.current;
  const daily = weather?.daily;

  const currentInfo = current ? getWeatherInfo(current.weather_code) : null;

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center text-3xl font-bold text-slate-800"
        >
          🌤️ Weather Dashboard
        </motion.h1>

        {/* Search */}
        <form onSubmit={handleSearch} className="mb-8 flex gap-3">
          <input
            value={cityInput}
            onChange={(e) => setCityInput(e.target.value)}
            placeholder="Enter city name..."
            className="min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500"
          />

          <motion.button
            whileTap={{ scale: 0.95 }}
            type="submit"
            disabled={loading}
            className="rounded-xl bg-blue-600 px-6 py-3 text-white disabled:opacity-50"
          >
            Search
          </motion.button>
        </form>

        {/* Loading */}
        <AnimatePresence>
          {loading && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-8 text-center text-blue-600"
            >
              Loading weather...
            </motion.p>
          )}
        </AnimatePresence>

        {/* Error */}
        {error && !loading && (
          <div className="rounded-xl bg-red-100 p-4 text-center text-red-600">
            {error}
          </div>
        )}

        {/* Weather Data */}
        {weather && current && daily && currentInfo && !loading && (
          <motion.div
            key={city}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Current Weather */}
            <div className="rounded-3xl bg-linear-to-br from-blue-600 to-indigo-700 p-8 text-white shadow-xl">
              <p className="text-lg opacity-80">{city}</p>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-6">
                <div>
                  <p className="text-7xl font-bold">
                    {Math.round(current.temperature_2m)}°
                  </p>

                  <p className="mt-3 text-xl">{currentInfo.label}</p>

                  <p className="mt-2 text-sm opacity-80">
                    Feels like {Math.round(current.apparent_temperature)}°C
                  </p>
                </div>

                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 3 }}
                  className="text-8xl"
                >
                  {currentInfo.icon}
                </motion.div>
              </div>
            </div>

            {/* Weather Details */}
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl bg-white p-6 shadow">
                <p className="text-slate-500">💧 Humidity</p>
                <p className="mt-3 text-2xl font-bold">
                  {current.relative_humidity_2m}%
                </p>
              </div>

              <div className="rounded-2xl bg-white p-6 shadow">
                <p className="text-slate-500">💨 Wind Speed</p>
                <p className="mt-3 text-2xl font-bold">
                  {current.wind_speed_10m} km/h
                </p>
              </div>

              <div className="rounded-2xl bg-white p-6 shadow">
                <p className="text-slate-500">🌧️ Precipitation</p>
                <p className="mt-3 text-2xl font-bold">
                  {current.precipitation} mm
                </p>
              </div>
            </div>

            {/* 7 Day Forecast */}
            <div className="rounded-2xl bg-white p-6 shadow">
              <h2 className="mb-5 text-xl font-bold">7-Day Forecast</h2>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {daily.time.map((date, index) => {
                  const info = getWeatherInfo(daily.weather_code[index]);

                  return (
                    <motion.div
                      key={date}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.08 }}
                      className="rounded-xl bg-slate-50 p-4 text-center"
                    >
                      <p className="text-sm text-slate-500">
                        {new Date(`${date}T12:00:00`).toLocaleDateString(
                          "en-US",
                          { weekday: "short" },
                        )}
                      </p>

                      <p className="my-3 text-3xl">{info.icon}</p>

                      <p className="text-sm font-semibold">
                        {Math.round(daily.temperature_2m_max[index])}°{" / "}
                        {Math.round(daily.temperature_2m_min[index])}°
                      </p>

                      <p className="mt-2 text-xs text-slate-500">
                        {info.label}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </main>
  );
}
