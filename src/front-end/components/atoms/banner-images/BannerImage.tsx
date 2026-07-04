type BannerImageProps = {
  src: string;
  alt?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
};

export function BannerImage({
  src,
  alt = '',
  className,
  loading = 'eager',
}: BannerImageProps) {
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
