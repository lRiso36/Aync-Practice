/*
===========================================================
PROJECT 2 — Focus Sprint Timer (setInterval)
===========================================================

🎯 WHAT YOU ARE BUILDING
A usable mini "pomodoro-style" timer with:
- big timer display (mm:ss)
- Start / Pause / Reset
- progress bar that fills up as time passes
- "Sprint Complete" message when done
*/
//grab DOM elements
const minutesInput = document.getElementById("minutesInput");
const secondsInput = document.getElementById("secondsInput");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");

const timeDisplay = document.getElementById("timeDisplay");
const statusText = document.getElementById("statusText");
const progressBarFill = document.getElementById("progressBarFill");

//debug
// console.log("minutesInput: ", minutesInput);
// console.log("secondsInput: ", secondsInput);

// console.log("startBtn: ", startBtn);
// console.log("pauseBtn: ", pauseBtn);
// console.log("resetBtn: ", resetBtn);

// console.log("timeDisplay: ", timeDisplay);
// console.log("statusText: ", statusText);
// console.log("progressBarFill: ", progressBarFill);

//create state variable
//id returned by setInterval
let intervalID = null;
//full sprint length in seconds
let totalSeconds = 0;
//countdown value
let remainingSeconds = 0;
//boolean, optional but helps prevent duplicate intervals
let isRunning = false;

//HELPER FUNCTIONS
function readInputSeconds() {
   //read inputs
   const minutes = Number(minutesInput.value);
   const seconds = Number(secondsInput.value);
   //convert to a single number
   const total = minutes * 60 + seconds;
   //validate > 0
   if(total <= 0) {
      statusText.textContent = "Warning: Enter a time greater than 0";
   }

   return total;
}

//return "mm:ss"
function formatTime(seconds) {
   const mins = Math.floor(seconds / 60);
   const secs = seconds % 60;

   return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function render() {
   //update time display
   timeDisplay.textContent = formatTime(remainingSeconds);
   //update progress bar width
   const timePassed = totalSeconds - remainingSeconds;
   let progress = (timePassed / totalSeconds) * 100;
   //clamp betweeen 0 and 100
   if (progress < 0) {
      progress = 0;
   } 
   if (progress > 100) {
      progress = 100;
   }
   progressBarFill.style.width = `${progress}%`;
}

function stopInterval() {
   //if intrvalID exists, clear
   if(intervalID){
      clearInterval(intervalID);
   }
   //reset variables
   intervalID = null;
   isRunning = false;
}

//start button behavior
startBtn.addEventListener("click", function() {
   //if isRunning, do nothing
   if(isRunning){
      return;
   }
   //if remaining seconds are 0, load new sprint
   if(remainingSeconds === 0){
      const inputTotal = readInputSeconds();
      if(inputTotal <= 0){
         return;
      }
      totalSeconds = inputTotal;
      remainingSeconds = totalSeconds;
      render();
   }
   //disable start, enable pause
   startBtn.disabled = true;
   pauseBtn.disabled = false;

   //statusText update
   statusText.textContent = "Running...";

   //setInterval every 100ms
   intervalID = setInterval(() => {
      remainingSeconds -= 1;
      render();
      //if 0 remaining seconds or less, sprint complete
      if (remainingSeconds <= 0){
         stopInterval();
         statusText.textContent = "Sprint Complete!";
         startBtn.disabled = false;
         pauseBtn.disabled = true;
      }
   }, 1000)
});

pauseBtn.addEventListener("click", function() {
   //stop interval
   stopInterval();
   //statusText = paused
   statusText.textContent = "Paused";
   //enable startBtn, disable pause
   startBtn.disabled = false;
   pauseBtn.disabled = true;
});

//reset button click behavior
resetBtn.addEventListener("click", function() {
   //stop interval
   stopInterval();
   //load inputs into total
   const inputTotal = readInputSeconds();
   totalSeconds = inputTotal;
   remainingSeconds = inputTotal;
   //render
   render();
   //status text update
   statusText.textContent = "Idle - set a sprint and press Start";

   //enable start, disable pause
   startBtn.disabled = false;
   pauseBtn.disabled = true;
});
/*

-----------------------------------------------------------
✅ TEST YOUR APP
- Set 0:10 and press Start → should finish and show complete
- Pause mid-way → time stops
- Start again → continues from remaining time
- Reset → returns to input time
*/

// ✅ WRITE YOUR CODE BELOW THIS LINE