import { useEffect, useState } from "react";

export const useCountdown = (deadlineMs: number) => {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, []);

  const diff = Math.max(0, deadlineMs - now);

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / (3600 * 24));
  const hours = Math.floor((totalSeconds % (3600 * 24)) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const isEnded = diff <= 0;

  const pad = (n: number) => n.toString().padStart(2, "0");

  return {
    days,
    hours,
    minutes,
    seconds,
    isEnded,
    formatted: `${days > 0 ? `${days}d ` : ""}${pad(hours)}:${pad(
      minutes
    )}:${pad(seconds)}`,
  };
};
