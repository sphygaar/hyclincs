import Link, { type LinkProps } from 'next/link';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import './hyclinics-button.css';

type Appearance = {
  children: ReactNode;
  className?: string;
  variant?: 'primary' | 'secondary' | 'black';
  surface?: 'gradient' | 'dark';
};

type Action = Appearance &
  Omit<ComponentPropsWithoutRef<'button'>, keyof Appearance> & { href?: never };

type Navigation = Appearance &
  Omit<ComponentPropsWithoutRef<typeof Link>, keyof Appearance | 'href' | 'legacyBehavior' | 'passHref'> &
  { href: LinkProps['href'] };

export type HyClinicsButtonProps = Action | Navigation;

function isNavigation(props: HyClinicsButtonProps): props is Navigation {
  return props.href !== undefined;
}

export default function HyClinicsButton(props: HyClinicsButtonProps) {
  const appearance = {
    className: ['hc-button', props.className].filter(Boolean).join(' '),
    'data-variant': props.variant ?? 'primary',
    'data-surface': props.surface ?? 'gradient',
  };
  const label = <span className="hc-button__label">{props.children}</span>;

  if (isNavigation(props)) {
    const { children, className, variant, surface, ...linkProps } = props;

    return <Link {...linkProps} {...appearance}>{label}</Link>;
  }

  const { children, className, variant, surface, href, type = 'button', ...buttonProps } = props;
  return <button {...buttonProps} {...appearance} type={type}>{label}</button>;
}
