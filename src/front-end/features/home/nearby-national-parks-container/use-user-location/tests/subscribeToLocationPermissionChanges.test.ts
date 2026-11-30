import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type { UserLocationState } from '../types/userLocationTypes.ts';
import { subscribeToLocationPermissionChanges } from '../useUserLocation.ts';

describe('subscribeToLocationPermissionChanges', () => {
  const mockGetCurrentPosition = vi.fn<Geolocation['getCurrentPosition']>();

  const mockPermissionsQuery = vi.fn<Permissions['query']>();

  const mockSetUserLocation = vi.fn<(state: UserLocationState) => void>();

  const expectedLoadingState: UserLocationState = {
    userLocationStatus: 'loading',
    coordinate: null,
    error: null,
  };

  const expectedPermissionDeniedState: UserLocationState = {
    userLocationStatus: 'error',
    coordinate: null,
    error: 'location-permission-not-granted',
  };

  let testPermissionStatus: PermissionStatus;

  let permissionSubscriptionController: AbortController;

  /*
  Simulates allowing location (granted), blocking it (denied), or resetting
  the browser to ask (prompt). Resetting is distinct from dismissing a prompt.
  Updates the permission state and fires the browser's change event so the
  subscription responds to the new setting.
  */
  const simulateLocationPermissionChange = (state: PermissionState): void => {
    Object.assign(testPermissionStatus, { state });
    testPermissionStatus.dispatchEvent(new Event('change'));
  };

  beforeEach(() => {
    mockGetCurrentPosition.mockReset();
    mockPermissionsQuery.mockReset();
    mockSetUserLocation.mockReset();

    const initialPermissionState: PermissionState = 'granted';

    testPermissionStatus = Object.assign(new EventTarget(), {
      state: initialPermissionState,
      name: 'geolocation',
      onchange: null,
    });
    permissionSubscriptionController = new AbortController();
    mockPermissionsQuery.mockResolvedValue(testPermissionStatus);

    vi.stubGlobal('navigator', {
      geolocation: { getCurrentPosition: mockGetCurrentPosition },
      permissions: { query: mockPermissionsQuery },
    });
  });

  afterEach(() => {
    permissionSubscriptionController.abort();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  describe('success test cases', () => {
    const initialLocationPermissionTestCases: ReadonlyArray<{
      testPermissionState: PermissionState;
    }> = [
      { testPermissionState: 'granted' },
      { testPermissionState: 'prompt' },
    ];

    it.each(initialLocationPermissionTestCases)(
      'should observe initial $testPermissionState permission and stop listening when aborted',
      async ({ testPermissionState }) => {
        simulateLocationPermissionChange(testPermissionState);

        const expectedLocationPermissionQuery: PermissionDescriptor = {
          name: 'geolocation',
        };

        await subscribeToLocationPermissionChanges(
          mockSetUserLocation,
          permissionSubscriptionController.signal,
        );

        expect(mockPermissionsQuery).toHaveBeenCalledExactlyOnceWith(
          expectedLocationPermissionQuery,
        );
        expect(mockGetCurrentPosition).toHaveBeenCalledOnce();

        simulateLocationPermissionChange('denied');

        expect(mockSetUserLocation).toHaveBeenLastCalledWith(
          expectedPermissionDeniedState,
        );

        permissionSubscriptionController.abort();
        mockSetUserLocation.mockClear();

        simulateLocationPermissionChange('granted');

        expect(mockSetUserLocation).not.toHaveBeenCalled();
        expect(mockGetCurrentPosition).toHaveBeenCalledOnce();
      },
    );

    const permissionChangeTestCases: ReadonlyArray<{
      initial: PermissionState;
      next: PermissionState;
      expectedUpdates: number;
    }> = [
      { initial: 'prompt', next: 'granted', expectedUpdates: 1 },
      { initial: 'granted', next: 'prompt', expectedUpdates: 1 },
      { initial: 'granted', next: 'granted', expectedUpdates: 1 },
      { initial: 'prompt', next: 'prompt', expectedUpdates: 1 },
      { initial: 'denied', next: 'granted', expectedUpdates: 2 },
      { initial: 'denied', next: 'prompt', expectedUpdates: 2 },
    ];

    it.each(permissionChangeTestCases)(
      'should handle permission changing from $initial to $next without duplicate coordinate requests',
      async ({ initial, next, expectedUpdates }) => {
        simulateLocationPermissionChange(initial);

        await subscribeToLocationPermissionChanges(
          mockSetUserLocation,
          permissionSubscriptionController.signal,
        );

        simulateLocationPermissionChange(next);

        expect(mockGetCurrentPosition).toHaveBeenCalledOnce();
        expect(mockSetUserLocation).toHaveBeenCalledTimes(expectedUpdates);
        expect(mockSetUserLocation).toHaveBeenLastCalledWith(
          expectedLoadingState,
        );
      },
    );

    it('should request coordinates again when access is blocked and then resets to prompt', async () => {
      await subscribeToLocationPermissionChanges(
        mockSetUserLocation,
        permissionSubscriptionController.signal,
      );

      simulateLocationPermissionChange('denied');
      simulateLocationPermissionChange('prompt');

      /*
      The setup starts with permission granted, so subscribing requests coordinates once.
      Blocking access does not request coordinates. Resetting permission to prompt
      starts a second request, allowing the browser to ask for location access again.
      */
      expect(mockGetCurrentPosition).toHaveBeenCalledTimes(2);
      expect(mockSetUserLocation).toHaveBeenLastCalledWith(
        expectedLoadingState,
      );
    });
  });

  describe('failure test cases', () => {
    it('should report initial denial without requesting coordinates', async () => {
      simulateLocationPermissionChange('denied');

      await subscribeToLocationPermissionChanges(
        mockSetUserLocation,
        permissionSubscriptionController.signal,
      );

      expect(mockGetCurrentPosition).not.toHaveBeenCalled();
      expect(mockSetUserLocation).toHaveBeenCalledExactlyOnceWith(
        expectedPermissionDeniedState,
      );
    });

    const blockedPermissionTestCases: ReadonlyArray<{
      initialPermissionState: PermissionState;
      testPermissionState: PermissionState;
    }> = [
      { initialPermissionState: 'prompt', testPermissionState: 'denied' },
      { initialPermissionState: 'granted', testPermissionState: 'denied' },
    ];

    it.each(blockedPermissionTestCases)(
      'should report denied access when the user changes $initialPermissionState to $testPermissionState',
      async ({ initialPermissionState, testPermissionState }) => {
        simulateLocationPermissionChange(initialPermissionState);

        await subscribeToLocationPermissionChanges(
          mockSetUserLocation,
          permissionSubscriptionController.signal,
        );

        simulateLocationPermissionChange(testPermissionState);

        expect(mockGetCurrentPosition).toHaveBeenCalledOnce();
        expect(mockSetUserLocation).toHaveBeenCalledTimes(2);
        expect(mockSetUserLocation).toHaveBeenLastCalledWith(
          expectedPermissionDeniedState,
        );
      },
    );

    it('should report a failed permission query without requesting coordinates', async () => {
      const testPermissionQueryError = new Error('Permission query failed');

      const expectedErrorState: UserLocationState = {
        userLocationStatus: 'error',
        coordinate: null,
        error: testPermissionQueryError,
      };

      mockPermissionsQuery.mockRejectedValue(testPermissionQueryError);

      await subscribeToLocationPermissionChanges(
        mockSetUserLocation,
        permissionSubscriptionController.signal,
      );

      expect(mockGetCurrentPosition).not.toHaveBeenCalled();
      expect(mockSetUserLocation).toHaveBeenCalledExactlyOnceWith(
        expectedErrorState,
      );
    });

    it('should report an exception thrown by the initial coordinate request', async () => {
      const testGeolocationError = new Error('Unexpected geolocation failure');

      const expectedErrorState: UserLocationState = {
        userLocationStatus: 'error',
        coordinate: null,
        error: testGeolocationError,
      };

      mockGetCurrentPosition.mockImplementation(() => {
        throw testGeolocationError;
      });

      await subscribeToLocationPermissionChanges(
        mockSetUserLocation,
        permissionSubscriptionController.signal,
      );

      expect(mockSetUserLocation).toHaveBeenLastCalledWith(expectedErrorState);
    });
  });
});
