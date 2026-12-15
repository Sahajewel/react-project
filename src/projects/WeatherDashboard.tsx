// Weather code থেকে Weather Condition বের করা

import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSnow,
  CloudSunRain,
  Key,
  Snowflake,
  Sun,
} from "lucide-react";

function getWeatherInfo(code: number) {
  if (code === 0) return { label: "Clear Sky", icon: Sun };
  if (code <= 3) return { label: "Partly Cloudy", icon: Cloud };
  if (code <= 48) return { label: "Foggy", icon: CloudFog };
  if (code <= 57) return { label: "Drizzle", icon: CloudDrizzle };
  if (code <= 67) return { label: "Rain", icon: CloudRain };
  if (code <= 77) return { label: "Snow", icon: Snowflake };
  if (code <= 82) return { label: "Rain Showers", icon: CloudSunRain };
  if (code <= 86) return { label: "Snow Showers", icon: CloudSnow };
  if (code <= 99) return { label: "Thunderstorm", icon: CloudLightning };

  return { label: "Unknown", icon: Key };
}

// // API থেকে City খুঁজে বের করা

async function getCity(city: string): Promise<Geolocation> {
  const params = new URLSearchParams({
    name: city,
    count: "1",
    language: "en",
    format: "json",
  });

  const response = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?${params}`,
  );
  if (!response.ok) {
    throw new Error("Cloud not search for this city.");
  }
  const data: { results?: Geolocation[] } = await response.json();
  if (!data.results || data.results.length === 0) {
    throw new Error("city not found. please try another city");
  }
  return data.results[0];
}

export default function WeatherDashboard() {
  return <div>WeatherDashboard</div>;
}
