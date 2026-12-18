const MODES = {
  focus: { minutes: 25, image: "images/study.png", say: "Eyes open. Study." },   // picture for studying
  break: { minutes: 5,  image: "images/rest.png",  say: "Eyes closed. Rest." }  // picture for resting
};

let mode = "focus";
let secondsLeft = MODES[mode].minutes * 60;
let timerId = null; 
let sessions = 0;

const $ = (id) => document.getElementById(id);
const buddy = $("buddy"), say = $("say"), time = $("time");
const startBtn = $("startBtn"), resetBtn = $("resetBtn"), count = $("count");
const focusTab = $("focusTab"), breakTab = $("breakTab");

function render() {
  const m = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const s = String(secondsLeft % 60).padStart(2, "0");
  time.textContent = m + ":" + s;
  document.title = m + ":" + s + " · Study Bat";
  document.body.dataset.mode = mode;   // the CSS reads this to change colors
  focusTab.setAttribute("aria-pressed", mode === "focus");
  breakTab.setAttribute("aria-pressed", mode === "break");
  startBtn.textContent = timerId ? "Pause" : "Start";
  buddy.classList.toggle("running", Boolean(timerId) && mode === "focus");
  count.textContent = "Sessions survived: " + sessions;
}

function setMode(newMode) {
  stop();
  mode = newMode;
  secondsLeft = MODES[mode].minutes * 60;
  buddy.src = MODES[mode].image;   // swap the picture for this mode
  say.textContent = MODES[mode].say;
  render();
}

function stop() {
  clearInterval(timerId);
  timerId = null;
}

function tick() {
  secondsLeft--;
  if (secondsLeft <= 0) finish();
  else render();
}

function finish() {
  const wasFocus = mode === "focus";
  if (wasFocus) sessions++;
  setMode(wasFocus ? "break" : "focus");
  say.textContent = wasFocus ? "Session survived. 🖤 Go brood." : "Back to the grind.";
  render();
}

function toggle() {
  if (timerId) stop();
  else timerId = setInterval(tick, 1000);  // run tick() every second
  render();
}

startBtn.addEventListener("click", toggle);
resetBtn.addEventListener("click", () => setMode(mode));
focusTab.addEventListener("click", () => setMode("focus"));
breakTab.addEventListener("click", () => setMode("break"));

buddy.src = MODES[mode].image;
render(); 