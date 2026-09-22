/** Uses the event timestamp so delayed delivery follows the original schedule. */
export function isWeatherCacheRunTime(
  scheduledTime: number,
  configuredHour: string,
): boolean {
  const localHour = Number(configuredHour);

  if (!Number.isInteger(localHour) || localHour < 2 || localHour > 23) {
    throw new Error(
      'WEATHER_CACHE_LOCAL_HOUR must be an integer from 2 to 23.',
    );
  }

  if (!Number.isFinite(scheduledTime)) {
    throw new Error('A valid scheduledTime is required.');
  }

  const time = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/London',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(new Date(scheduledTime));

  return time === `${localHour.toString().padStart(2, '0')}:00`;
}
