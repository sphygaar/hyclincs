'use client';

import { useEffect } from 'react';
import { connectWhyScroll } from './whyScroll';
import './why-it-works.css';

export default function WhyItWorksMotion({ sectionId }: { sectionId: string }) {
  useEffect(() => {
    const section = document.getElementById(sectionId);
    const track = section?.querySelector<HTMLElement>('[data-why-track]');
    const stops = Array.from(section?.querySelectorAll<HTMLElement>('[data-why-stop]') ?? []);
    if (!section || !track || stops.length < 2 || !section.querySelector('[data-why-photo]')) return;
    const indicator = document.createElement('span');
    indicator.setAttribute('data-why-indicator', '');
    indicator.setAttribute('aria-hidden', 'true');
    track.append(indicator);

    const disconnect = connectWhyScroll(section, (state) => {
      section.toggleAttribute('data-why-motion', !!state);
      section.toggleAttribute('data-why-pointer-visible', Boolean(state?.showPointer));
      if (!state) {
        section.style.removeProperty('--why-photo-scale');
        track.style.removeProperty('--why-pointer-y');
        return;
      }
      section.style.setProperty('--why-photo-scale', String(state.photoScale));
      const bounds = track.getBoundingClientRect();
      const first = stops[0].getBoundingClientRect();
      const last = stops[stops.length - 1].getBoundingClientRect();
      const start = first.top + first.height / 2 - bounds.top;
      const end = last.top + last.height / 2 - bounds.top;
      const zoom = parseFloat(document.documentElement.style.zoom) || 1;
      track.style.setProperty('--why-pointer-y', `${(start + (end - start) * state.pointer) / zoom}px`);
    });

    return () => {
      disconnect();
      indicator.remove();
    };
  }, [sectionId]);

  return null;
}
