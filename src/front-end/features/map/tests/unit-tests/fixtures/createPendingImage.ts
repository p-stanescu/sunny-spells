export function createPendingImage(): {
  promise: Promise<{ data: HTMLImageElement }>;
  resolve: (image: { data: HTMLImageElement }) => void;
} {
  let resolve!: (image: { data: HTMLImageElement }) => void;
  const promise = new Promise<{ data: HTMLImageElement }>((resolveImage) => {
    resolve = resolveImage;
  });

  return { promise, resolve };
}
