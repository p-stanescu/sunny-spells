import { afterEach, describe, expect, it, vi, type Mock } from 'vitest';
import type { TemperatureMarkerMap } from '../../adapters/temperatures/types/temperatureRenderingTypes.ts';
import { createPendingImage } from './fixtures/createPendingImage.ts';
import { applyMapTemperatureMarkers } from '../../adapters/temperatures/applyMapTemperatureMarkers.ts';

function createMarkerMap(): {
  map: { [Method in keyof TemperatureMarkerMap]: Mock };
  image: HTMLImageElement;
  lifetime: AbortController;
  resolveImage: (imageId: string) => Promise<void>;
} {
  const image = new Image(192, 240);

  const map = {
    setMissingStyleImageResolver: vi.fn(),
    loadImage: vi.fn().mockResolvedValue({ data: image }),
    addImage: vi.fn(),
    hasImage: vi.fn().mockReturnValue(false),
  };

  const lifetime = new AbortController();

  applyMapTemperatureMarkers(map, lifetime.signal);

  const [resolveImage] = map.setMissingStyleImageResolver.mock.calls[0];

  return { map, image, lifetime, resolveImage };
}

describe('applyMapTemperatureMarkers', () => {
  afterEach(() => vi.restoreAllMocks());

  describe('success test cases', () => {
    it('loads only the requested temperature image with the existing display size', async () => {
      const { map, image, resolveImage } = createMarkerMap();

      await resolveImage('unrelated-style-image');
      expect(map.loadImage).not.toHaveBeenCalled();

      await resolveImage('weather-temperature-marker');

      expect(map.loadImage).toHaveBeenCalledWith(
        expect.stringContaining('temperature-location.webp'),
      );
      expect(map.addImage).toHaveBeenCalledExactlyOnceWith(
        'weather-temperature-marker',
        image,
        { pixelRatio: 3 },
      );
    });

    it('shares one image request between simultaneous layer requests', async () => {
      const { map, image, resolveImage } = createMarkerMap();

      const imageRequest = createPendingImage();
      map.loadImage.mockReturnValue(imageRequest.promise);

      const firstRequest = resolveImage('weather-temperature-marker');

      const secondRequest = resolveImage('weather-temperature-marker');
      expect(map.loadImage).toHaveBeenCalledOnce();

      imageRequest.resolve({ data: image });
      await Promise.all([firstRequest, secondRequest]);
      await resolveImage('weather-temperature-marker');

      expect(map.loadImage).toHaveBeenCalledOnce();
      expect(map.addImage).toHaveBeenCalledOnce();
    });

    it('does not register a pending image after its map is removed', async () => {
      const { map, image, lifetime, resolveImage } = createMarkerMap();

      const imageRequest = createPendingImage();
      map.loadImage.mockReturnValue(imageRequest.promise);

      const pendingImage = resolveImage('weather-temperature-marker');
      lifetime.abort();
      imageRequest.resolve({ data: image });
      await pendingImage;

      expect(map.hasImage).not.toHaveBeenCalled();
      expect(map.addImage).not.toHaveBeenCalled();
    });

    it('does not start another image request once its map has been removed', async () => {
      const { map, lifetime, resolveImage } = createMarkerMap();
      lifetime.abort();

      await resolveImage('weather-temperature-marker');

      expect(map.loadImage).not.toHaveBeenCalled();
    });

    it('keeps replacement maps independent of the previous pending image', async () => {
      const previous = createMarkerMap();

      const current = createMarkerMap();

      const imageRequest = createPendingImage();
      previous.map.loadImage.mockReturnValue(imageRequest.promise);

      const pendingPreviousImage = previous.resolveImage(
        'weather-temperature-marker',
      );
      previous.lifetime.abort();
      await current.resolveImage('weather-temperature-marker');
      imageRequest.resolve({ data: previous.image });
      await pendingPreviousImage;

      expect(previous.map.addImage).not.toHaveBeenCalled();
      expect(current.map.addImage).toHaveBeenCalledOnce();
    });
  });

  describe('failure test cases', () => {
    it('reports a failed image request without registering an incomplete marker, and allows a later retry', async () => {
      const { map, resolveImage } = createMarkerMap();

      const error = new Error('Marker image unavailable');

      const logError = vi.spyOn(console, 'error').mockImplementation(() => {});
      map.loadImage.mockRejectedValueOnce(error);

      await resolveImage('weather-temperature-marker');

      expect(logError).toHaveBeenCalledWith(expect.objectContaining({ error }));
      expect(map.addImage).not.toHaveBeenCalled();

      await resolveImage('weather-temperature-marker');
      expect(map.addImage).toHaveBeenCalledOnce();
    });
  });
});
