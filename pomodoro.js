let timeLeft = 25 * 60;
let timerId = null;

const timerDisplay = document.getElementById('timer');

function updateDisplay() {
    if (!timerDisplay) return; 
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;
    timerDisplay.innerText = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
}

function startTimer() {
    if (timerId !== null) return;
    timerId = setInterval(() => {
        if (timeLeft > 0) {
            timeLeft--;
            updateDisplay();
        }
    }, 1000);
}

function stopTimer() {
    clearInterval(timerId);
    timerId = null;
}

function resetTimer() {
    stopTimer();
    timeLeft = 25 * 60;
    updateDisplay();
}
document.getElementById('start')?.addEventListener('click', startTimer);
document.getElementById('stop')?.addEventListener('click', stopTimer);
document.getElementById('reset')?.addEventListener('click', resetTimer);