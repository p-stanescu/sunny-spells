export function simulateLocationPermissionChange(
  permission: PermissionStatus,
  state: PermissionState,
): void {
  Object.assign(permission, { state });
  permission.dispatchEvent(new Event('change'));
}
