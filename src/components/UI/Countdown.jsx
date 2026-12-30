import React, { useEffect } from "react";

function getTimeLeft(expiryDate) {
  const seconds = Math.max(0, Math.floor((expiryDate - Date.now()) / 1000));
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return `${h}h ${m}m ${s}s`;
}

const Countdown = ({ expiryDate }) => {
  useEffect(() => {
    // Owl copies cards so it can loop, and React can't update those copies.
    const timer = setInterval(() => {
      document
        .querySelectorAll(`[data-expiry="${expiryDate}"]`)
        .forEach((box) => (box.textContent = getTimeLeft(expiryDate)));
    }, 1000);
    return () => clearInterval(timer);
  }, [expiryDate]);

  return (
    <div className="de_countdown" data-expiry={expiryDate}>
      {getTimeLeft(expiryDate)}
    </div>
  );
};

export default Countdown;