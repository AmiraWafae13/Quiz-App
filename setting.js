const menu = document.querySelector(".setting-menu");
const settings  = document.querySelector(".setting-icon");


settings.addEventListener("click",e => change())
function change(){
menu.classList.toggle("show");

    // toggle aria-expanded for accessibility
const expanded = menu.classList.contains("show");
console.log("setting_icon"+document.querySelector(".setting-icon"));
settings.setAttribute("aria-expanded",expanded);

}

    const timer = document.querySelector("#timer-switch");

function timerSwitch(){
    let timerSetting = false;


    timerSetting = timer.checked;
    localStorage.setItem("timerSetting",timerSetting);
}
timer.addEventListener("change", timerSwitch);

let DarkModeSetting = false;
const DarkMode = document.querySelector("#dark-switch");
function DarkModeSwitch(){
    DarkModeSetting = DarkMode.checked;
    localStorage.setItem("DarkModeSetting",DarkModeSetting);
    document.body.classList.toggle("dark-mode");
}
DarkMode.addEventListener("change", DarkModeSwitch);