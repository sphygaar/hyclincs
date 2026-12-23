'use client';

import { useEffect } from 'react';
import { attachComparisonReveal } from './comparison-reveal';
import './comparison-reveal.css';

export default function ComparisonMotion({ sectionId }: { sectionId: string }) {
  useEffect(() => {
    const el = document.getElementById(sectionId);
    if (el) return attachComparisonReveal(el);
  }, [sectionId]);
  return null;
}
