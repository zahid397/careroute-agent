export interface WeatherData {
  temp: number; humidity: number; rainfall: number; wind: number;
  feelsLike: number; description: string; icon: string;
}

export const fetchWeather = async (): Promise<WeatherData> => {
  const key = import.meta.env.VITE_WEATHER_API_KEY
  if (!key) return MOCK_WEATHER

  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=Dhaka,BD&units=metric&appid=${key}`
    )
    if (!res.ok) throw new Error(`${res.status}`)
    const d = await res.json()
    return {
      temp: Math.round(d.main.temp),
      humidity: d.main.humidity,
      rainfall: d.rain?.['1h'] || d.rain?.['3h'] || 0,
      wind: Math.round(d.wind.speed * 3.6),
      feelsLike: Math.round(d.main.feels_like),
      description: d.weather[0].description,
      icon: d.weather[0].icon
    }
  } catch {
    return MOCK_WEATHER
  }
}

const MOCK_WEATHER: WeatherData = {
  temp: 32, humidity: 78, rainfall: 12, wind: 15,
  feelsLike: 38, description: 'scattered clouds', icon: '03d'
}
