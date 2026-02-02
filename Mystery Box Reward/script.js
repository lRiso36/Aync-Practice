/*
===========================================================
PROJECT 3 — Mystery Box Reward Loader
(Promises + then/catch + async/await + try/catch)
===========================================================

🎯 WHAT YOU ARE BUILDING
A mini UI where you click "Open Mystery Box".
The app "loads" for a moment (suspense)... then:
✅ shows a reward (success)
OR
❌ shows an error (failure)
(It fails sometimes ON PURPOSE so you can practice errors.)

You also have a toggle:
- Use then/catch
- Use async/await

*/
//button elements
const openBtn = document.getElementById("openBtn");
const resetBtn = document.getElementById("resetBtn");

//toggle elements
const thenModeRadio = document.getElementById("thenModeRadio");
const asyncModeRadio = document.getElementById("asyncModeRadio");

//ui elements
const loadingText = document.getElementById("loadingText");
const resultCard = document.getElementById("resultCard");
const rewardEmoji = document.getElementById("rewardEmoji");
const rewardName = document.getElementById("rewardName");
const rewardMeta = document.getElementById("rewardMeta");
const errorCard = document.getElementById("errorCard");
const errorMessage = document.getElementById("errorMessage");

//debug
// console.log(thenModeRadio.checked);
// console.log(asyncModeRadio.checked);

//function that returns a Promise
function loadReward() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      //success 70% of tme
      const success = Math.random() < 0.7;
      if(success){
      //if success, resolve box  
      resolve({
        emoji: `🎁`,
        name: "Neon Charm",
        meta: "Legendary"
      });
      } else { //reject box
        reject("Box failed to open :(");
      }
    }, 1200);
  });
}

//HELPER FUNCTIONS
function showLoading() {
  //update text
  loadingText.style.display = "block";
  loadingText.textContent = "Loading...";
  //hide cards
  resultCard.style.display = "none";
  errorCard.style.display = "none";
  //disbale openBtn
  openBtn.disabled = true;
}

function showSuccess(reward) {
  //hide loading text
  loadingText.style.display = "none";
  //show result card
  resultCard.style.display = "block";
  //fill reward items
  rewardEmoji.textContent = reward.emoji;
  rewardName.textContent = reward.name;
  rewardMeta.textContent = reward.meta;
  //hide error card
  errorCard.style.display = "none";
  //enable openBtn
  openBtn.disabled = false;
}

function showError(message){
  //hide loading text
  loadingText.style.display = "none";
  //show error card
  errorCard.style.display = "block";
  errorMessage.textContent = message;
  //hide resultCard
  resultCard.style.display = "none";
  //enable openBtn
  openBtn.disabled = false;
}

function resetUI() {
  //hide loading text
  loadingText.style.display = "none";
  //hide cards
  resultCard.style.display = "none";
  errorCard.style.display = "none";
  //clear previous texts
  rewardEmoji.textContent = '';
  rewardName.textContent = '';
  rewardMeta.textContent = '';
  //enable openBtn
  openBtn.disabled = false;
}

openBtn.addEventListener("click", function() {
  showLoading()

  //if then/catch was chosen
  if(thenModeRadio.checked) {
    loadReward()
    .then(reward => showSuccess(reward))
    .catch(err => showError(err));
    return;
  }
  runAsyncMode();
  //rest is if aync mode was chosen
  async function runAsyncMode() {
    try {
      const reward = await loadReward();
      showSuccess(reward);
    } catch (err) {
      showError(err);
    }
  }
});

//resetBtn click
resetBtn.addEventListener("click", function() {
  resetUI();
});

/*
✅ TEST YOUR APP
- Click Open 10 times: you should see BOTH success and error.
- Switch mode and try again.
- Confirm button disables while loading.
*/
