type ImageProps = {
  src: string;
  alt: string;
  className: string;
  loading: 'eager' | 'lazy';
};

export function Image({ src, alt, className, loading }: ImageProps) {
  const image = (
    <img
      className={className}
      src={src}
      alt={alt}
      loading={loading}
      draggable={false}
    />
  );

  return image;
}
