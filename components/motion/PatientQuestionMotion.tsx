'use client';

import { useEffect } from 'react';

const panels = ['google', 'ai'] as const;
const duration = 5100;
const typingStart = 260;
const typingEnd = 1740;
const tapStart = 1900;
const tapMiddle = 1990;
const tapEnd = 2110;
const revealStart = 2210;
const revealEnd = 2650;
const holdEnd = 4500;
const resetEnd = 4820;
const at = (ms: number) => ms / duration;
const loop = { duration, iterations: Infinity };

type Targets = {
  prompt: HTMLElement;
  send: HTMLElement;
  results: HTMLElement[];
};

function findTargets(root: HTMLElement): Targets[] {
  return panels.flatMap((id) => {
    const panel = root.querySelector<HTMLElement>(`[data-patient-screen="${id}"]`);
    if (!panel) return [];
    const prompt = panel.querySelector<HTMLElement>('[data-patient-prompt]');
    const send = panel.querySelector<HTMLElement>('[data-patient-send]');
    const results = Array.from(panel.querySelectorAll<HTMLElement>('[data-patient-result]'));
    return prompt && send && results.length ? [{ prompt, send, results }] : [];
  });
}

function typingFrames(prompt: HTMLElement): Keyframe[] {
  const text = prompt.firstChild;
  const box = prompt.getBoundingClientRect();
  const source = prompt.textContent ?? '';
  const characters = Array.from(source);
  if (!characters.length) return [];

  const range = document.createRange();
  let end = 0;
  const canMeasure = prompt.childNodes.length === 1 && text instanceof Text && box.width > 0;
  const opacity = getComputedStyle(prompt).opacity;
  return [
    { clipPath: 'inset(-3px 100% -3px 0)', opacity: 0, offset: 0, easing: 'steps(1, end)' },
    ...characters.map((character, index) => {
      end += character.length;
      const fraction = (index + 1) / characters.length;
      let right = 100 * (1 - fraction);
      if (canMeasure && index + 1 < characters.length) {
        range.setStart(text, 0);
        range.setEnd(text, end);
        right = Math.min(100, Math.max(0, 100 * (box.right - range.getBoundingClientRect().right) / box.width));
      }
      return {
        clipPath: `inset(-3px ${right}% -3px -3px)`,
        opacity,
        offset: at(typingStart + fraction * (typingEnd - typingStart)),
        easing: 'steps(1, end)',
      };
    }),
    { clipPath: 'inset(-3px -3px -3px -3px)', opacity, offset: at(holdEnd) },
    { clipPath: 'inset(-3px -3px -3px -3px)', opacity: 0, offset: at(resetEnd) },
    { clipPath: 'inset(-3px 100% -3px 0)', opacity: 0, offset: 1 },
  ];
}

function createPointer() {
  const namespace = 'http://www.w3.org/2000/svg';
  const pointer = document.createElementNS(namespace, 'svg');
  const path = document.createElementNS(namespace, 'path');
  pointer.setAttribute('viewBox', '0 0 16 20');
  pointer.setAttribute('width', '16');
  pointer.setAttribute('height', '20');
  pointer.setAttribute('aria-hidden', 'true');
  pointer.setAttribute('data-patient-pointer', '');
  Object.assign(pointer.style, {
    position: 'fixed',
    pointerEvents: 'none',
    overflow: 'visible',
    opacity: '0',
    zIndex: '3',
  });
  path.setAttribute('d', 'M0 0 L1.8 15.4 L5.5 11.4 L8.9 17 L11.4 15.5 L8 9.9 L13.4 9.4 Z');
  path.setAttribute('fill', '#18332a');
  path.setAttribute('stroke', '#fff');
  path.setAttribute('stroke-width', '1.1');
  path.setAttribute('stroke-linejoin', 'round');
  pointer.append(path);
  document.body.append(pointer);
  return pointer;
}

function makeTrack({ prompt, send, results }: Targets) {
  const frames = typingFrames(prompt);
  if (!frames.length) return;
  const pointer = createPointer();
  function positionPointer() {
    const rect = send.getBoundingClientRect();
    const zoom = parseFloat(document.documentElement.style.zoom) || 1;
    pointer.style.left = `${(rect.left + rect.width / 2) / zoom}px`;
    pointer.style.top = `${(rect.top + rect.height / 2) / zoom}px`;
  }
  positionPointer();

  const animations = [
    prompt.animate(frames, loop),
    send.animate([
      { scale: '1', offset: 0 },
      { scale: '1', offset: at(tapStart), easing: 'ease-in-out' },
      { scale: '.96', offset: at(tapMiddle), easing: 'ease-in-out' },
      { scale: '1', offset: at(tapEnd) },
      { scale: '1', offset: 1 },
    ], loop),
    pointer.animate([
      { opacity: 0, translate: '23px 19px', offset: 0 },
      { opacity: 0, translate: '23px 19px', offset: at(1450), easing: 'ease-out' },
      { opacity: 1, translate: '0 0', offset: at(tapStart) },
      { opacity: 1, translate: '1px 1px', offset: at(tapMiddle) },
      { opacity: 1, translate: '0 0', offset: at(tapEnd), easing: 'ease-out' },
      { opacity: 0, translate: '7px 5px', offset: at(2380) },
      { opacity: 0, translate: '7px 5px', offset: 1 },
    ], loop),
    ...results.map((result) => {
      const opacity = getComputedStyle(result).opacity;
      return result.animate([
        { opacity: 0, offset: 0 },
        { opacity: 0, offset: at(revealStart), easing: 'ease-out' },
        { opacity, offset: at(revealEnd) },
        { opacity, offset: at(holdEnd), easing: 'ease-out' },
        { opacity: 0, offset: at(resetEnd) },
        { opacity: 0, offset: 1 },
      ], loop);
    }),
  ];
  animations.forEach((animation) => {
    animation.pause();
    animation.currentTime = 0;
  });
  return { animations, positionPointer, pointer };
}

export default function PatientQuestionMotion({ sectionId }: { sectionId: string }) {
  useEffect(() => {
    const section = document.getElementById(sectionId);
    if (!section || typeof section.animate !== 'function') return;
    const targets = findTargets(section);
    if (targets.length !== panels.length) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let observer: IntersectionObserver | undefined;
    let tracks: Array<NonNullable<ReturnType<typeof makeTrack>>> = [];
    let running = false;

    function positionPointers() {
      tracks.forEach(({ positionPointer }) => positionPointer());
    }

    function stop() {
      running = false;
      tracks.forEach(({ animations, pointer }) => {
        animations.forEach((animation) => animation.cancel());
        pointer.remove();
      });
      tracks = [];
    }

    function start() {
      if (running || reducedMotion.matches) return;
      running = true;
      tracks = targets.map(makeTrack).filter((track) => track !== undefined);
      const startTime = document.timeline.currentTime;
      tracks.forEach(({ animations }) => animations.forEach((animation) => {
        animation.play();
        if (startTime !== null) animation.startTime = startTime;
      }));
    }

    function prepare() {
      observer?.disconnect();
      stop();
      if (reducedMotion.matches || !section) return;
      if ('IntersectionObserver' in window) {
        observer = new IntersectionObserver(([entry]) => {
          if (entry?.isIntersecting) start();
          else stop();
        }, { threshold: 0.22 });
        observer.observe(section);
      } else {
        start();
      }
    }

    prepare();
    window.addEventListener('scroll', positionPointers, { capture: true, passive: true });
    window.addEventListener('resize', positionPointers);
    reducedMotion.addEventListener('change', prepare);
    return () => {
      observer?.disconnect();
      stop();
      window.removeEventListener('scroll', positionPointers, true);
      window.removeEventListener('resize', positionPointers);
      reducedMotion.removeEventListener('change', prepare);
    };
  }, [sectionId]);

  return null;
}
