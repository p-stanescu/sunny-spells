import type { Temperature } from '../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';

export function formatTemperatureCelsius(value: Temperature['value']): string {
  const roundedTemperature = Math.round(value);

  const temperatureLabel = `${roundedTemperature}°C`;

  return temperatureLabel;
}
