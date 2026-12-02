import type { ComponentProps } from 'react';

export function Image(props: ComponentProps<'img'>) {
  return <img draggable={false} {...props} />;
}
