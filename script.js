const targetDate = new Date("2026-06-22T00:00:00");
const units = ["days", "hours", "minutes", "seconds"];
const lastValues = { days: null, hours: null, minutes: null, seconds: null };

function updateCountdown() {
  const now = new Date();
  const diff = targetDate - now;

  if (diff <= 0) return;

  const timeLeft = {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };

  units.forEach((unit) => {
    const newVal = String(timeLeft[unit]).padStart(2, "0");
    const flip = document.getElementById(unit);
    const front = flip.querySelector(".front");
    const back = flip.querySelector(".back");

    if (lastValues[unit] !== newVal) {
      back.textContent = newVal;
      flip.classList.remove("animate");
      void flip.offsetWidth;
      front.textContent = newVal;
      flip.classList.add("animate");
      lastValues[unit] = newVal;
    }
  });
}

setInterval(updateCountdown, 1000);
updateCountdown();