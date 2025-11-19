import React, { useEffect, useState } from "react";

const CountdownTimer = ({ targetDate }) => {
  const calculateTimeLeft = () => {
    const difference = +new Date(targetDate) - +new Date();
    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    } else {
      timeLeft = { expired: true };
    }

    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(calculateTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  if (timeLeft.expired) {
    return <p className="text-red-400 font-semibold">⏰ Event Expired</p>;
  }

  return (
    <div className="flex gap-3 text-lg text-white font-semibold justify-center">
      <div>{timeLeft.days}d</div>:
      <div>{timeLeft.hours}h</div>:
      <div>{timeLeft.minutes}m</div>:
      <div>{timeLeft.seconds}s</div>
    </div>
  );
};

export default CountdownTimer;
