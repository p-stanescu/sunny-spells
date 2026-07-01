type OverlayImageProps = {
  src: string;
  alt?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
};

export function OverlayImage({
  src,
  alt = '',
  className,
  loading = 'eager',
}: OverlayImageProps) {
  return (
    <img
      className={className}
      src={src}
      alt={alt}
      loading={loading}
      draggable={false}
    />
  );
}
