import Image from 'next/image';

type LocalVisibilityAnimationProps = {
  className?: string;
  src?: string;
};

export default function LocalVisibilityAnimation({
  className,
  src = '/hyclinics/local-visibility.svg',
}: LocalVisibilityAnimationProps) {
  return (
    <Image
      className={className}
      src={src}
      alt="A dental clinic connected to six nearby locations within a 3–5 mile service area."
      width={1032}
      height={495}
      unoptimized
      style={{ display: 'block', width: '100%', maxWidth: 960, height: 'auto', marginInline: 'auto' }}
    />
  );
}
