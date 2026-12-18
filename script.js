const MODES = {
  focus: { minutes: 25, image: "images/study.png", say: "Eyes open. Study." },   // picture for studying
  break: { minutes: 5,  image: "images/rest.png",  say: "Eyes closed. Rest." }  // picture for resting
};

let mode = "focus";
let secondsLeft = MODES[mode].minutes * 60;
let timerId = null;   // null means paused
let sessions = 0;