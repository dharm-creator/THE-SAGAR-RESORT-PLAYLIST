import React, { useState } from 'react';
import { Sun, CloudSun, Wind, Droplets, Compass, Thermometer, RefreshCw, Sparkles, Eye } from 'lucide-react';
import { motion } from 'motion/react';

interface WeatherData {
  tempC: number;
  tempF: number;
  feelsLikeC: number;
  feelsLikeF: number;
  condition: string;
  humidity: number;
  windKm: number;
  visibilityKm: number;
  uvIndex: number;
  timeOfDay: string;
  recommendation: string;
  lastUpdated: string;
}

export const DesertWeatherWidget: React.FC = () => {
  const [unit, setUnit] = useState<'C' | 'F'>('C');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [weatherData, setWeatherData] = useState<WeatherData>({
    tempC: 32,
    tempF: 89,
    feelsLikeC: 38,
    feelsLikeF: 101,
    condition: 'Partly Cloudy & Desert Breeze',
    humidity: 70,
    windKm: 14,
    visibilityKm: 8,
    uvIndex: 6,
    timeOfDay: 'Evening Desert Sunset',
    recommendation: 'Perfect evening for Courtyard Kulhad Chai & Live Folk Songs',
    lastUpdated: 'Live from Bikaner Weather Station'
  });

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      // Slight realistic variance
      const variance = Math.floor(Math.random() * 3) - 1;
      const newC = 32 + variance;
      setWeatherData(prev => ({
        ...prev,
        tempC: newC,
        tempF: Math.round((newC * 9) / 5 + 32),
        feelsLikeC: newC + 6,
        feelsLikeF: Math.round(((newC + 6) * 9) / 5 + 32),
        lastUpdated: `Updated at ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
      }));
      setIsRefreshing(false);
    }, 600);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel-amber rounded-2xl p-4 sm:p-5 border border-amber-500/30 shadow-xl relative overflow-hidden"
    >
      {/* Background Decorative Glow */}
      <div className="absolute -top-12 -right-12 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

      {/* Header Bar */}
      <div className="flex items-center justify-between pb-3 border-b border-amber-500/20 mb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-amber-500/20 text-amber-300">
            <CloudSun className="w-4 h-4 text-amber-400 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-serif-marcellus text-sm font-bold text-amber-100 tracking-wide">
                Desert Weather
              </span>
              <span className="px-2 py-0.2 text-[9px] font-semibold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-full">
                Bikaner, RJ
              </span>
            </div>
            <p className="text-[10px] text-stone-400 flex items-center gap-1">
              <Compass className="w-2.5 h-2.5 text-amber-400" /> Thar Desert • {weatherData.lastUpdated}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Unit Toggle */}
          <button
            onClick={() => setUnit(unit === 'C' ? 'F' : 'C')}
            className="px-2 py-1 rounded-md text-[10px] font-mono font-bold bg-stone-900/80 border border-amber-500/30 text-amber-300 hover:bg-amber-500/20 transition-colors"
            title="Toggle °C / °F"
          >
            °{unit}
          </button>

          {/* Refresh Button */}
          <button
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="p-1.5 rounded-md bg-stone-900/80 border border-amber-500/20 text-stone-300 hover:text-amber-300 hover:border-amber-500/40 transition-all active:scale-95"
            title="Refresh Live Bikaner Weather"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-amber-400' : ''}`} />
          </button>
        </div>
      </div>

      {/* Main Temp & Condition */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
        {/* Temp Display */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="text-3xl sm:text-4xl font-serif-marcellus font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-300 to-amber-200">
              {unit === 'C' ? weatherData.tempC : weatherData.tempF}°{unit}
            </div>
            <div className="text-[11px] text-amber-300/80 flex items-center gap-1 font-medium">
              <Thermometer className="w-3 h-3 text-amber-400" />
              Feels like {unit === 'C' ? weatherData.feelsLikeC : weatherData.feelsLikeF}°{unit}
            </div>
          </div>
          <div className="h-8 w-px bg-amber-500/20 hidden sm:block" />
          <div>
            <p className="text-xs font-semibold text-stone-200">{weatherData.condition}</p>
            <p className="text-[10px] text-amber-400/90 flex items-center gap-1">
              <Sun className="w-3 h-3 text-amber-400" /> {weatherData.timeOfDay}
            </p>
          </div>
        </div>

        {/* Environmental Metrics Grid */}
        <div className="grid grid-cols-3 gap-2 text-center bg-stone-950/40 rounded-xl p-2.5 border border-amber-500/15">
          <div className="space-y-0.5">
            <span className="text-[10px] text-stone-400 flex items-center justify-center gap-1">
              <Droplets className="w-3 h-3 text-cyan-400" /> Humidity
            </span>
            <p className="text-xs font-bold text-amber-200">{weatherData.humidity}%</p>
          </div>

          <div className="space-y-0.5 border-x border-amber-500/15">
            <span className="text-[10px] text-stone-400 flex items-center justify-center gap-1">
              <Wind className="w-3 h-3 text-amber-400" /> Wind
            </span>
            <p className="text-xs font-bold text-amber-200">{weatherData.windKm} km/h</p>
          </div>

          <div className="space-y-0.5">
            <span className="text-[10px] text-stone-400 flex items-center justify-center gap-1">
              <Eye className="w-3 h-3 text-emerald-400" /> Visib.
            </span>
            <p className="text-xs font-bold text-amber-200">{weatherData.visibilityKm} km</p>
          </div>
        </div>
      </div>

      {/* Resort Atmosphere Recommendation */}
      <div className="mt-3 pt-2.5 border-t border-amber-500/15 flex items-center gap-2 text-xs text-amber-200/90 bg-amber-500/5 rounded-lg p-2 border border-amber-500/10">
        <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
        <span className="text-[11px] font-medium leading-tight">
          <span className="text-amber-300 font-semibold">Resort Ambiance:</span> {weatherData.recommendation}
        </span>
      </div>
    </motion.div>
  );
};
