import { useEffect, useRef, useCallback } from 'react';

export function useKeyCapture(onCapture: (keys: string) => void, active: boolean) {
  const pressedRef = useRef<Set<string>>(new Set());
  const capturedRef = useRef(false);

  const buildCombo = useCallback(() => {
    const parts: string[] = [];
    const mods = pressedRef.current;
    if (mods.has('Control')) parts.push('Ctrl');
    if (mods.has('Alt')) parts.push('Alt');
    if (mods.has('Shift')) parts.push('Shift');
    for (const k of mods) {
      if (!['Control', 'Alt', 'Shift', 'Meta'].includes(k)) {
        parts.push(k.length === 1 ? k.toUpperCase() : k);
      }
    }
    return parts.join('+');
  }, []);

  useEffect(() => {
    if (!active) return;
    capturedRef.current = false;

    const handleDown = (e: KeyboardEvent) => {
      e.preventDefault();
      e.stopPropagation();
      pressedRef.current.add(e.key === ' ' ? 'Space' : e.key);
    };

    const handleUp = (e: KeyboardEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (!capturedRef.current && pressedRef.current.size > 0) {
        const combo = buildCombo();
        if (combo && !['Ctrl', 'Alt', 'Shift'].includes(combo)) {
          capturedRef.current = true;
          onCapture(combo);
        }
      }
      pressedRef.current.delete(e.key === ' ' ? 'Space' : e.key);
      if (pressedRef.current.size === 0) capturedRef.current = false;
    };

    window.addEventListener('keydown', handleDown, true);
    window.addEventListener('keyup', handleUp, true);
    return () => {
      window.removeEventListener('keydown', handleDown, true);
      window.removeEventListener('keyup', handleUp, true);
      pressedRef.current.clear();
    };
  }, [active, onCapture, buildCombo]);
}
