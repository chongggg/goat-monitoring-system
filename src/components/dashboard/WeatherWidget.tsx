import { Card } from "@/components/ui/card";
import { Cloud, CloudRain, Sun, Wind, Droplets, Thermometer } from "lucide-react";
import { cn } from "@/lib/utils";

interface WeatherData {
  temperature: number;
  humidity: number;
  windSpeed: number;
  rainfall: number;
  condition: "sunny" | "cloudy" | "rainy";
  forecast: string;
}

const currentWeather: WeatherData = {
  temperature: 24,
  humidity: 65,
  windSpeed: 12,
  rainfall: 3.5,
  condition: "cloudy",
  forecast: "Partly cloudy with chance of rain",
};

export function WeatherWidget() {
  const getWeatherIcon = () => {
    switch (currentWeather.condition) {
      case "sunny":
        return Sun;
      case "rainy":
        return CloudRain;
      default:
        return Cloud;
    }
  };

  const WeatherIcon = getWeatherIcon();

  return (
    <Card className="p-6 bg-gradient-sky border-border hover:shadow-2xl transition-all duration-500 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-2xl -mr-24 -mt-24"></div>
      
      <div className="space-y-4 relative z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-sm animate-float">
              <WeatherIcon className="h-8 w-8 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Weather</h3>
              <p className="text-sm text-white/80">{currentWeather.forecast}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-5xl font-bold text-white">{currentWeather.temperature}°</p>
            <p className="text-sm text-white/80 uppercase tracking-wide">{currentWeather.condition}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="interactive-card p-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
            <div className="flex items-center gap-2 mb-2">
              <Droplets className="h-5 w-5 text-white" />
              <span className="text-sm text-white/80">Humidity</span>
            </div>
            <div className="flex items-end gap-1">
              <p className="text-3xl font-bold text-white">{currentWeather.humidity}</p>
              <p className="text-lg text-white/80 mb-0.5">%</p>
            </div>
            <div className="mt-2 h-1.5 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-white rounded-full animate-fill"
                style={{ width: `${currentWeather.humidity}%` }}
              ></div>
            </div>
          </div>

          <div className="interactive-card p-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
            <div className="flex items-center gap-2 mb-2">
              <Wind className="h-5 w-5 text-white" />
              <span className="text-sm text-white/80">Wind</span>
            </div>
            <div className="flex items-end gap-1">
              <p className="text-3xl font-bold text-white">{currentWeather.windSpeed}</p>
              <p className="text-lg text-white/80 mb-0.5">km/h</p>
            </div>
            <div className="mt-2 flex gap-1">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className={cn(
                    "flex-1 h-1.5 rounded-full",
                    i < Math.floor(currentWeather.windSpeed / 5)
                      ? "bg-white"
                      : "bg-white/20"
                  )}
                ></div>
              ))}
            </div>
          </div>

          <div className="interactive-card p-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
            <div className="flex items-center gap-2 mb-2">
              <CloudRain className="h-5 w-5 text-white" />
              <span className="text-sm text-white/80">Rainfall</span>
            </div>
            <div className="flex items-end gap-1">
              <p className="text-3xl font-bold text-white">{currentWeather.rainfall}</p>
              <p className="text-lg text-white/80 mb-0.5">mm</p>
            </div>
            <p className="text-xs text-white/70 mt-2">Today</p>
          </div>

          <div className="interactive-card p-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
            <div className="flex items-center gap-2 mb-2">
              <Thermometer className="h-5 w-5 text-white" />
              <span className="text-sm text-white/80">Feels Like</span>
            </div>
            <div className="flex items-end gap-1">
              <p className="text-3xl font-bold text-white">{currentWeather.temperature + 2}</p>
              <p className="text-lg text-white/80 mb-0.5">°C</p>
            </div>
            <p className="text-xs text-white/70 mt-2">Comfort index: Good</p>
          </div>
        </div>
      </div>
    </Card>
  );
}
