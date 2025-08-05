let timer;
let seconds = 0;
let isRunning = false;

function updateDisplay() {
  let hrs = Math.floor(seconds / 3600);
  let mins = Math.floor((seconds % 3600) / 60);
  let secs = seconds % 60;

  document.getElementById("display").textContent =
    `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function startTimer() {
  if (!isRunning) {
    isRunning = true;
    timer = setInterval(() => {
      seconds++;
      updateDisplay();
    }, 1000);
  }
}

function pauseTimer() {
  if (isRunning) {
    clearInterval(timer);
    isRunning = false;
  }
}

function resetTimer() {
  clearInterval(timer);
  seconds = 0;
  isRunning = false;
  updateDisplay();
  document.getElementById("laps").innerHTML = "";
}

function recordLap() {
  if (isRunning) {
    const lapTime = document.getElementById("display").textContent;
    const lapList = document.getElementById("laps");
    const li = document.createElement("li");
    li.textContent = `Lap ${lapList.children.length + 1}: ${lapTime}`;
    lapList.appendChild(li);
  }
}

updateDisplay();

