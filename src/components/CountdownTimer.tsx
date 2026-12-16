import React, { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

export const CountdownTimer: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 6,
    hours: 23,
    minutes: 59,
    seconds: 59
  });

  useEffect(() => {
    const STORAGE_KEY = 'affiliate_letter_timer_target_v1';
    let target = Number(localStorage.getItem(STORAGE_KEY));
    
    // Default 7 days from now if not set or if expired
    const sevenDaysMs = 7 * 24 * 60 * 60 * 1000;
    if (!target || isNaN(target) || target <= Date.now()) {
      target = Date.now() + sevenDaysMs;
      localStorage.setItem(STORAGE_KEY, target.toString());
    }

    const updateTimer = () => {
      const now = Date.now();
      const difference = target - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, []);

  const pad = (num: number) => String(num).padStart(2, '0');

  return (
    <div className="w-full bg-red-700 text-white py-3 px-4 shadow-md">
      <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-center">
        <div className="flex items-center gap-1.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-amber-300">
          <Clock className="w-4 h-4 animate-pulse" />
          <span>Special 7-Day Advisory Window Closes In:</span>
        </div>

        <div className="flex items-center gap-2 text-sm sm:text-base font-mono font-bold">
          <div className="bg-black/30 px-2 py-0.5 rounded text-white border border-white/20">
            {pad(timeLeft.days)} <span className="text-[10px] font-sans font-normal opacity-80 uppercase">Days</span>
          </div>
          <span>:</span>
          <div className="bg-black/30 px-2 py-0.5 rounded text-white border border-white/20">
            {pad(timeLeft.hours)} <span className="text-[10px] font-sans font-normal opacity-80 uppercase">Hrs</span>
          </div>
          <span>:</span>
          <div className="bg-black/30 px-2 py-0.5 rounded text-white border border-white/20">
            {pad(timeLeft.minutes)} <span className="text-[10px] font-sans font-normal opacity-80 uppercase">Mins</span>
          </div>
          <span>:</span>
          <div className="bg-black/30 px-2 py-0.5 rounded text-amber-300 border border-white/20">
            {pad(timeLeft.seconds)} <span className="text-[10px] font-sans font-normal opacity-80 uppercase">Secs</span>
          </div>
        </div>
      </div>
    </div>
  );
};
