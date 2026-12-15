import { useEffect, useState } from 'react';
import { useReducedMotion } from './useReducedMotion';

function webglOk(): boolean {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch {
    return false;
  }
}

/** Decide whether to render the 3D scene or the static fallback. */
export function useCan3D(): boolean {
  const reduced = useReducedMotion();
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const lowPower = (navigator.hardwareConcurrency ?? 4) <= 2;
    setOk(!reduced && !lowPower && webglOk());
  }, [reduced]);
  return ok;
}
