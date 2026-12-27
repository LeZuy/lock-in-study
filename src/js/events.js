import { handleSettingsFormSubmit } from "./settings.js";
import { pauseTimer, resumeTimer } from "./timer.js";

const modes = document.querySelectorAll(".mode");
const getStartedMessage = document.querySelector(".get-started");
const settingsModalPopover = document.querySelector("#settings-modal");
const settingsModalApplyButton = document.querySelector(".settings-modal__btn");
const fontButtons = document.querySelectorAll("[data-font]");
const accentColorButtons = document.querySelectorAll("[data-accent-color]");
const playPauseButton = document.querySelector(".play-pause-btn");

// https://heroicons.com/
const PLAY_SVG = "M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z";
const PAUSE_SVG = "M15.75 5.25v13.5m-7.5-13.5v13.5";

export function setupEventListeners() {
    
    let isPlaying = false;
    playPauseButton.addEventListener("click", () => {
        if(isPlaying){
            pauseTimer();
            togglePlayPauseBtn(isPlaying);
        }
        else{
            resumeTimer();
            togglePlayPauseBtn(isPlaying);
        }
        isPlaying = !isPlaying;
    })

    modes.forEach((mode) => mode.addEventListener("click", switchModes));

    document.addEventListener("keyup", (e) => {
        if (e.target.localName === "input") return;
        if (e.key === "s") settingsModalPopover.togglePopover();
    });

    setupActiveToggleEvents(fontButtons);
    setupActiveToggleEvents(accentColorButtons);

    settingsModalApplyButton.addEventListener("click", handleSettingsFormSubmit);
}

function switchModes(event) {
    const secondsForMode = parseInt(event.target.dataset.time, 10);
    modes.forEach((mode) => mode.classList.remove("active"));
    event.target.classList.add("active");
    getStartedMessage.style.display = "none";
    timer(secondsForMode);
}

function setupActiveToggleEvents (buttons) {
    buttons.forEach((button) => {
        button.addEventListener("click", (e) => {
            buttons.forEach((button) => button.classList.remove("active"));
            e.target.classList.add("active");
        });
    });
}

function togglePlayPauseBtn (isPlaying) {
    let playPauseButtonPath = playPauseButton.querySelector("path");
    playPauseButtonPath.setAttribute("d", isPlaying?  PLAY_SVG :PAUSE_SVG);
}