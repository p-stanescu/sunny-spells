import type { NationalParkDisplay } from '../../national-park-boundary/types/nationalParkDisplayTypes.ts';
import type { TemperatureDisplay } from '../../temperature-points/types/temperatureDisplayTypes.ts';

export type MapLoadSubscription = {
  unsubscribe: () => void;
};

export type MapLifecycle = NationalParkDisplay &
  TemperatureDisplay & {
    subscribeToReady: (onReady: () => void) => MapLoadSubscription;
    remove: () => void;
  };
