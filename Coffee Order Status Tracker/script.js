/*
===========================================================
PROJECT 1 — Coffee Order Status Tracker (setTimeout)
===========================================================

🎯 WHAT YOU ARE BUILDING
A small UI where you click “Place Order” and the order progresses:
Idle → Pending → Brewing → Ready

You will SEE the difference between:
✅ Synchronous code (runs immediately)
✅ Asynchronous code (runs later)

-----------------------------------------------------------
IMPORTANT CONCEPT (READ THIS)
When you click a button:
1) Your click handler runs synchronously (right now)
2) Any setTimeout callbacks run later (after the delay)
That’s why your first console logs appear before the status changes.
*/

//grab all DOM elements
const placeBtn = document.getElementById("placeBtn");
const cancelBtn = document.getElementById("cancelBtn");
const resetBtn = document.getElementById("resetBtn");

const statusText = document.getElementById("statusText");
const orderIdText = document.getElementById("orderIdText");
const stepPending = document.getElementById("stepPending");
const stepBrewing = document.getElementById("stepBrewing");
const stepReady = document.getElementById("stepReady");

//debug
// console.log("placeBtn = ", placeBtn);
// console.log("cancelBtn = ", cancelBtn);
// console.log("resetBtn = ", resetBtn);
// console.log("statusText = ", statusText);
// console.log("orderIdText = ", orderIdText);
// console.log("stepPending = ", stepPending);
// console.log("stepBrewing = ", stepBrewing);
// console.log("stepReady = ", stepReady);

//set variables
let currentOrderId = "";
const timeoutIds = [];
//Example idea:
//const timeoutIds = [];
//const id = setTimeout(...);
//timeoutIds.push(id);

//HELPER FUNCTIONS
function resetTimeline() {
   //remove all classes "active" and "done" from steps
   stepBrewing.classList.remove("active", "done");
   stepPending.classList.remove("active", "done");
   stepReady.classList.remove("active", "done");

   //set statusText to "Idle"
   statusText.textContent = "Idle";

   //set orderIdText to "-"
   orderIdText.textContent = "-";
}

function setStep(stepElement, state) {
   //if state active, add active
   //if state done, remove active and add done
   if(state === "active"){
      stepElement.classList.add("active");
   }
   if(state === "done"){
      stepElement.classList.remove("active");
      stepElement.classList.add("done");
   }
}

function setStatus(text, tone) {
   //set status text to text
   statusText.textContent = text;
   //tone can be nuetral, warn, good, bad
   //update css class on status text or body to change color
   statusText.classList.remove(
      "tone-neutral",
      "tone-warn",
      "tone-good",
      "tone-bad"
   );

   statusText.classList.add(`tone-${tone}`);
}

function clearAllTimeouts() {
   //loop thorugh and clear all timeouts
   timeoutIds.forEach((id) => {
      clearTimeout(id);
   });
   //reset timeout array
   timeoutIds.length = 0;
}

//place order button (setTimeout chain)
placeBtn.addEventListener("click", function() {
   //update log
   console.log("SYNC: Place Order clicked");
   //clear timeouts in case user clicks twice
   clearAllTimeouts();
   //generate order id
   const randomId = String(Math.floor(Math.random() * 10000));
   currentOrderId = `CF-${randomId}`;
   orderIdText.textContent = currentOrderId;

   //disable placeBtn, enable cancelBtn
   placeBtn.disabled = true;
   cancelBtn.disabled = false;

   //immediately show "Pending"
   setStatus("Pending", "warn");
   setStep(stepPending, "active");

   const brewingId = setTimeout(() => {
      //set pending done and brewing active
      setStep(stepPending, "done");
      setStep(stepBrewing, "active");

      //set status
      setStatus("Brewing", "warn");
   },1500)
   timeoutIds.push(brewingId);

   //schedule ready after 3.5 secs
   const readyId = setTimeout(() => {
      //set brewing done and ready active
      setStep(stepBrewing, "done");
      setStep(stepReady, "active");

      //set satus
      setStatus("Ready", "good");

      //disable cancelBtn, enable placeBtn
      cancelBtn.disabled = true;
      placeBtn.disabled = false;
   }, 3500);
   //store timeout id
      timeoutIds.push(readyId);
});

//cancel button (clearTimeout)
cancelBtn.addEventListener("click", function() {
   //log 
   console.log("SYNC: Cancel clicked");
   //clear all timeouts
   clearAllTimeouts();
   //set status
   setStatus("Cancelled", "bad");
   //enable place, disable cancel
   placeBtn.disabled = false;
   cancelBtn.disabled = true;
});

//reset button
resetBtn.addEventListener("click", function () {
   //bring back to Idle
   clearAllTimeouts();
   resetTimeline();
   placeBtn.disabled = false;
   cancelBtn.disabled = true;
})
