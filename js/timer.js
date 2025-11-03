function timeToNY() {
  const currentDate = new Date();
  const newYear2025 = new Date(Date.UTC(2025, 0, 1, 0, 0, 0));

  const ms = 3600000;
  const msForNY2025 = newYear2025 - currentDate;

  const days = Math.floor(msForNY2025 / (ms * 24));
  const hours = Math.floor((msForNY2025 - (days * (ms * 24))) / ms);
  const minutes = Math.floor((msForNY2025 - (days * (ms * 24)) - (hours * ms)) / (1000 * 60));
  const seconds = Math.floor((msForNY2025 - (days * (ms * 24)) - (hours * ms) - (minutes * 1000 * 60)) / 1000);

  const timeArr = [days, hours, minutes, seconds];
  const timerNumbersArr = document.querySelectorAll('.timer__numbers');

  timerNumbersArr.forEach((elem, index) => {
    elem.textContent = timeArr[index];
  });
};

let timerId = setTimeout(function time() {
  timeToNY();
  timerId = setTimeout(time, 1000);
}, 1000);

export {timeToNY};