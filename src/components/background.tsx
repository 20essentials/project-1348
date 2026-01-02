'use client';
import { swarmBackground } from '@/lib/threejs-toys.module.cdn.min.js';

import '@/styles/background.css';
import { useEffect } from 'react';
export function Background() {
  useEffect(() => {
    const bg = swarmBackground({
      el: document.getElementById('app'),
      eventsEl: document.body,
      gpgpuSize: 256,
      color: [Math.random() * 0xffffff, Math.random() * 0xffffff],
      geometry: 'default'
    });

    //@ts-ignore
    bg.three.camera.position.set(0, 0, 200);

    document.body.addEventListener('click', () => {
      bg.setColors([Math.random() * 0xffffff, Math.random() * 0xffffff]);
    });
  }, []);

  return (
    <div id='app'>
      <div id='hero'></div>
    </div>
  );
}
