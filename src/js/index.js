import { setupEventListeners } from "./events.js";
import { loadSettings,  } from "./settings.js";
import { displayTimeLeft, getLockInTime, setSecondsLeft} from "./timer.js";

setupEventListeners();
loadSettings();

setSecondsLeft(getLockInTime());
displayTimeLeft(getLockInTime());