/**
 * Application service for temperature data.
 *
 * Coordinates calls to weather adapters and applies any temperature-specific
 * rules before returning data to the caller.
 */

export class TemperatureService {
  async getCurrentTemperatureByLocation(location: string) {
    // TODO: call OpenWeather adapter
  }
}
