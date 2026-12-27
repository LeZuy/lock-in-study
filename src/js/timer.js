const lockinTime = document.querySelector(".lock-in__time");
const audio = document.querySelector("audio");

let countdown;
let finish;
let secondsLeft = getLockInTime ();

export function getLockInTime () {
    const lockInMode = document.querySelector("[data-lock-in]");
    return parseInt(lockInMode.dataset.time, 10);
}

export function setSecondsLeft (s){
    secondsLeft = s;
}

export function displayTimeLeft(seconds){
    const minutes = Math.floor(seconds / 60);
    const secondsR =  seconds % 60;
    let displayTime = `${minutes < 10 ? "0" : "" }${minutes}:${secondsR < 10 ? "0" : ""}${secondsR}`;
    document.title = displayTime;
    lockinTime.textContent = displayTime;
}

export function pauseTimer(){
    displayTimeLeft(secondsLeft);
    clearInterval(countdown);
    secondsLeft = Math.round((finish - Date.now()) / 1000);
}

export function resumeTimer() {
    clearInterval(countdown);
    finish = Date.now() + secondsLeft * 1000;
    displayTimeLeft(secondsLeft);
    countdown = setInterval(() => {
            secondsLeft = Math.round((finish - Date.now()) / 1000);
            displayTimeLeft(secondsLeft);
            if(secondsLeft <= 0) {
                clearInterval(countdown);
                document.title = "Time up!";
                audio.play();
            }
        }, 1000);
}