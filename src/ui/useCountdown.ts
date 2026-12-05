import { useEffect, useState } from 'react';

/** Secondi rimasti; si ferma quando `running` diventa false. Senza `seconds` non fa nulla. */
export function useCountdown(seconds: number | undefined, running: boolean): number | undefined {
  const [left, setLeft] = useState(seconds);
  useEffect(() => {
    if (seconds === undefined || !running) return;
    const end = Date.now() + seconds * 1000;
    const timer = setInterval(() => setLeft(Math.max(0, Math.ceil((end - Date.now()) / 1000))), 250);
    return () => clearInterval(timer);
  }, [seconds, running]);
  return left;
}
