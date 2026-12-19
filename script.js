const hoursInput = document.getElementById('hours');
const minutesInput = document.getElementById('minutes');
const secondsInput = document.getElementById('seconds');
const startTimerBtn = document.getElementById('start-timer-btn');
const timersList = document.getElementById('timers-list');
const emptyStateMsg = document.getElementById('empty-state-msg');

let timers = [];
let nextTimerId = 1;

function playAlertSound() {
  const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();

  oscillator.type = 'sine';
  oscillator.frequency.setValueAtTime(880, audioCtx.currentTime);
  gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);

  oscillator.connect(gainNode);
  gainNode.connect(audioCtx.destination);

  oscillator.start();
  oscillator.stop(audioCtx.currentTime + 0.8);
}

function formatTime(totalSeconds) {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;

  const pad = (num) => String(num).padStart(2, '0');
  return `${pad(hrs)} : ${pad(mins)} : ${pad(secs)}`;
}

function updateEmptyState() {
  emptyStateMsg.style.display = timers.length === 0 ? 'block' : 'none';
}

function createTimer(totalSeconds) {
  const id = nextTimerId++;

  const timerCard = document.createElement('div');
  timerCard.className = 'timer-card';
  timerCard.dataset.id = id;

  timerCard.innerHTML = `
    <span class="input-label">Time Left :</span>
    <span class="timer-time">${formatTime(totalSeconds)}</span>
    <button class="timer-btn" type="button">Delete</button>
  `;

  timersList.appendChild(timerCard);

  const timeDisplay = timerCard.querySelector('.timer-time');
  const actionBtn = timerCard.querySelector('.timer-btn');

  let remainingSeconds = totalSeconds;

  const intervalId = setInterval(() => {
    remainingSeconds--;

    if (remainingSeconds > 0) {
      timeDisplay.textContent = formatTime(remainingSeconds);
    } else {
      clearInterval(intervalId);
      timerCard.classList.add('timer-ended');
      timeDisplay.textContent = 'Timer Is Up !';
      actionBtn.textContent = 'Stop';
      playAlertSound();
    }
  }, 1000);

  timers.push({ id, intervalId, element: timerCard });
  updateEmptyState();

  actionBtn.addEventListener('click', () => {
    clearInterval(intervalId);
    timerCard.remove();
    timers = timers.filter((t) => t.id !== id);
    updateEmptyState();
  });
}

startTimerBtn.addEventListener('click', () => {
  const hours = parseInt(hoursInput.value, 10) || 0;
  const minutes = parseInt(minutesInput.value, 10) || 0;
  const seconds = parseInt(secondsInput.value, 10) || 0;

  if (hours < 0 || minutes < 0 || minutes > 59 || seconds < 0 || seconds > 59) {
    alert('Please enter valid time values (Minutes & Seconds between 0-59).');
    return;
  }

  const totalSeconds = hours * 3600 + minutes * 60 + seconds;

  if (totalSeconds <= 0) {
    alert('Please set a timer greater than 0 seconds.');
    return;
  }

  createTimer(totalSeconds);

  hoursInput.value = '';
  minutesInput.value = '';
  secondsInput.value = '';
});
