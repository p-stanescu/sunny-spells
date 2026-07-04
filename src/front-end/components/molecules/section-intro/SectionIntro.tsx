import { type ReactNode } from 'react';

import { OverlayImage } from '../../atoms/overlays/overlayImage.tsx';
import { Heading } from '../../atoms/typorgraphy/heading/heading.tsx';

type SectionIntroProps = {
  heading: ReactNode;
  children?: ReactNode;
  overlaySrc?: string;
  overlayAlt?: string;
  className?: string;
  headingClassName?: string;
  contentClassName?: string;
  overlayClassName?: string;
};

export function SectionIntro({
  heading,
  children,
  overlaySrc,
  overlayAlt = '',
  className,
  headingClassName,
  contentClassName,
  overlayClassName,
}: SectionIntroProps) {
  return (
    <header {...(className ? { className } : {})}>
      <Heading
        headingSize="h2"
        {...(headingClassName ? { className: headingClassName } : {})}
      >
        {heading}
      </Heading>

      {children ? (
        <div {...(contentClassName ? { className: contentClassName } : {})}>
          {children}
        </div>
      ) : null}

      {overlaySrc ? (
        <OverlayImage
          src={overlaySrc}
          alt={overlayAlt}
          {...(overlayClassName ? { className: overlayClassName } : {})}
        />
      ) : null}
    </header>
  );
}
