'use client';

import { useEffect } from 'react';
import { connectServiceScroll } from './serviceScroll';
import './services-scroll.css';

export default function ServiceScrollMotion({ sectionId }: { sectionId: string }) {
  useEffect(() => {
    const rail = document.getElementById(sectionId);
    if (rail) return connectServiceScroll(rail);
  }, [sectionId]);

  return null;
}
