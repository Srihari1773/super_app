import React, { useState, useEffect } from "react";
import { fetchCurrentWeather } from "../services/apiServices";
import { Cloud, CloudRain, Sun, Wind, Droplets, Thermometer, Gauge } from "lucide-react";

const WeatherWidget = () => {
  const [weather, setWeather] = useState(null);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    // Clock tick
    const clockInterval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    // Weather load
    const loadWeather = async () => {
      try {
        const data = await fetchCurrentWeather("Mumbai");
        setWeather(data);
      } catch (err) {
        console.error(err);
      }
    };
    loadWeather();

    return () => {
      clearInterval(clockInterval);
    };
  }, []);

  const formatDateTime = (date) => {
    const m = (date.getMonth() + 1).toString().padStart(2, "0");
    const d = date.getDate().toString().padStart(2, "0");
    const y = date.getFullYear();
    let h = date.getHours();
    const min = date.getMinutes().toString().padStart(2, "0");
    const ampm = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    const formattedHour = h.toString().padStart(2, "0");
    return `${m}-${d}-${y} ${formattedHour}:${min} ${ampm}`;
  };

  const getWeatherIcon = (main) => {
    if (!main) return <Cloud className="weather-icon-img" />;
    const desc = main.toLowerCase();
    if (desc.includes("rain") || desc.includes("drizzle") || desc.includes("heavy")) {
      return <CloudRain className="weather-icon-img" style={{ color: "#84C2FF" }} />;
    }
    if (desc.includes("clear") || desc.includes("sun")) {
      return <Sun className="weather-icon-img" style={{ color: "#E7C021" }} />;
    }
    return <Cloud className="weather-icon-img" style={{ color: "#A5A5A5" }} />;
  };

  if (!weather) {
    return (
      <div className="widget-weather" style={{ backgroundColor: "#111639", padding: "20px" }}>
        <span>Loading weather...</span>
      </div>
    );
  }

  const temp = Math.round(weather.main.temp);
  const pressure = weather.main.pressure;
  const humidity = weather.main.humidity;
  const windSpeed = weather.wind.speed;
  const condition = weather.weather[0].main;

  return (
    <div className="widget-weather">
      <div className="weather-header">
        <span>{formatDateTime(time)}</span>
      </div>
      <div className="weather-body">
        <div className="weather-status">
          {getWeatherIcon(condition)}
          <span className="weather-desc">{condition}</span>
        </div>

        <div className="weather-temp-divider"></div>

        <div className="weather-temp">
          <span>{temp}°C</span>
          <div className="weather-info-row" style={{ fontSize: "0.75rem", color: "#8C92B5", marginTop: "4px" }}>
            <Gauge size={12} />
            <span>{pressure} mb Pressure</span>
          </div>
        </div>

        <div className="weather-temp-divider"></div>

        <div className="weather-pressure-humidity">
          <div className="weather-info-row">
            <Wind size={14} style={{ color: "#C1C1C1" }} />
            <span>{windSpeed} km/h Wind</span>
          </div>
          <div className="weather-info-row">
            <Droplets size={14} style={{ color: "#84C2FF" }} />
            <span>{humidity}% Humidity</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherWidget;
