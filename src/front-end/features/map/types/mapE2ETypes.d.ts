import type { Map } from 'maplibre-gl';

declare global {
  var __mapPageE2EEnabled: boolean | undefined;
  var __mapPageE2EMap: Map | undefined;
}
