
"use client";

import { useEffect, useState } from "react";

const FALLBACK_LOCATION = {
  latitude: 12.9141,
  longitude: 74.856,
  name: "Mangalore",
};

export default function WeatherCard() {
  const [weather, setWeather] = useState(null);
  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function getWeather(latitude, longitude, locationName) {
      try {
        setLoading(true);
        setError("");

        const url =
          `https://api.open-meteo.com/v1/forecast?latitude=${latitude}` +
          `&longitude=${longitude}` +
          "&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m" +
          "&timezone=auto";

        const response = await fetch(url);

        if (!response.ok) {
          throw new Error("Unable to fetch weather data.");
        }

        const data = await response.json();

        if (!data.current) {
          throw new Error("Weather data is unavailable.");
        }

        if (active) {
          setWeather(data.current);
          setLocation(locationName);
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    function useFallbackLocation() {
      getWeather(
        FALLBACK_LOCATION.latitude,
        FALLBACK_LOCATION.longitude,
        FALLBACK_LOCATION.name
      );
    }

    if (!navigator.geolocation) {
      useFallbackLocation();
    } else {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          getWeather(
            position.coords.latitude,
            position.coords.longitude,
            "Your current location"
          );
        },
        () => useFallbackLocation(),
        { timeout: 10000 }
      );
    }

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return <div className="p-4 rounded-xl bg-white shadow">Loading weather...</div>;
  }

  if (error) {
    return <div className="p-4 rounded-xl bg-white shadow text-red-600">{error}</div>;
  }

  if (!weather) {
    return <div className="p-4 rounded-xl bg-white shadow">No weather data available.</div>;
  }

 return (
  <div className="p-6 rounded-2xl bg-white shadow-lg border border-gray-200">
    <h2 className="text-xl font-bold text-gray-900">
      Current Weather
    </h2>

    <p className="text-sm font-medium text-gray-600 mt-1">
      {location}
    </p>

    <p className="text-5xl font-bold text-gray-900 mt-4">
      {weather.temperature_2m}°C
    </p>

    <div className="mt-5 grid grid-cols-2 gap-4 text-sm font-semibold text-gray-800">
      <p>Feels like: {weather.apparent_temperature}°C</p>
      <p>Humidity: {weather.relative_humidity_2m}%</p>
      <p>Wind: {weather.wind_speed_10m} km/h</p>
    </div>
  </div>
);
}
