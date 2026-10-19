import type { Map, NavigationControl } from 'maplibre-gl';

export type AnimatedNavigationControlState = {
  navigationControl: NavigationControl;
  controlContainer: HTMLElement | undefined;
  controlledMap: Map | undefined;
};
