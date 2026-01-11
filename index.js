const start = document.getElementById("start");
const stoper = document.getElementById("stop");
const reset = document.getElementById("reset");

const óra = document.getElementById("óra");
const perc = document.getElementById("perc");
const masodperc = document.getElementById("masodperc");

let timer = null;

let oraI = 0;
let percI = 0;
let masodpercI = 0;

function futtatas() {
    masodpercI++;

    if (masodpercI === 60) {
        masodpercI = 0;
        percI++;
    }

    if (percI === 60) {
        percI = 0;
        oraI++;
    }

    óra.textContent = String(oraI).padStart(2, "0") + ":";
    perc.textContent = String(percI).padStart(2, "0") + ":";
    masodperc.textContent = String(masodpercI).padStart(2, "0");
}

// Start
start.onclick = function () {
    if (timer === null) {
        timer = setInterval(futtatas, 900);
    }
};

// Stop
stoper.onclick = function () {
    clearInterval(timer);
    timer = null;
};

// Reset
reset.onclick = function () {
    clearInterval(timer);
    timer = null;

    oraI = 0;
    percI = 0;
    masodpercI = 0;

    óra.textContent = "00:";
    perc.textContent = "00:";
    masodperc.textContent = "00";
};
s