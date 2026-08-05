import { startWeatherEngine } from "./weatherEngine.js";

const background = document.querySelector(".background");

const weatherData = JSON.parse(background.dataset.weather);

const weatherState = startWeatherEngine(weatherData);

console.log(weatherState);
const cloudLayer = document.getElementById("cloud-layer");
const rainLayer = document.getElementById("rain-layer");
const transitionCloud = document.getElementById("transition-cloud");
const templates = [

    document.getElementById("cloud-big"),
    document.getElementById("cloud-wide"),
    document.getElementById("cloud-small"),
    document.getElementById("cloud-flat")

];
const lightning =
document.getElementById("lightning");

const clouds = [];

function random(min, max) {
    return Math.random() * (max - min) + min;
}

function createCloud(index, total) {
const template =
templates[
Math.floor(Math.random()*templates.length)
];

const cloud =
template.content.firstElementChild.cloneNode(true);

    /* ---------------- Horizontal Position ---------------- */

   let x;

x = random(-50, window.innerWidth - 250);

cloud.style.left = x + "px";

    /* ---------------- Depth Layer ---------------- */

    const layer = Math.random();

let scale;
let opacity;
let speed;
let blur;
let zIndex;

switch (weatherState.clouds) {

    case "few":

        scale = random(0.45, 0.65);
        opacity = random(0.35, 0.55);
        speed = random(180, 240);
        blur = 1;
        zIndex = 1;
        break;

    case "medium":

        if (layer < 0.5) {

            scale = random(0.55, 0.85);
            opacity = random(0.45, 0.70);
            speed = random(140, 190);
            blur = 1;
            zIndex = 2;

        } else {

            scale = random(0.90, 1.15);
            opacity = random(0.70, 0.90);
            speed = random(90, 130);
            blur = 0;
            zIndex = 3;

        }

        break;

    case "heavy":

        if (layer < 0.4) {

            scale = random(0.70, 1.00);
            opacity = random(0.55, 0.75);
            speed = random(120, 170);
            blur = 1;
            zIndex = 2;

        } else {

            scale = random(1.00, 1.35);
            opacity = random(0.80, 0.95);
            speed = random(70, 110);
            blur = 0;
            zIndex = 3;

        }

        break;

    default:

        scale = random(0.60, 0.90);
        opacity = random(0.50, 0.70);
        speed = random(150, 200);
        blur = 1;
        zIndex = 2;
}

    /* ---------------- Height ---------------- */

    let y;

    if (scale < 0.45) {

        y = random(15, 60);

    }
    else if (scale < 0.70) {

        y = random(60, 120);

    }
    else {

        y = random(120, 190);

    }

    cloud.style.top = y + "px";

    /* ---------------- Rotation ---------------- */

    const rotation = random(-7, 7);

    cloud.style.transform =
        `scale(${scale}) rotate(${rotation}deg)`;

    cloud.style.opacity =
opacity * random(0.85,1.05);

    cloud.style.filter =
        `blur(${blur}px)`;

    cloud.style.zIndex = zIndex;

    /* ---------------- Animation ---------------- */

    cloud.style.animationDuration =
        `${speed}s, ${random(5, 9)}s`;

    cloud.style.animationDelay =
        `${random(-100, 0)}s, 0s`;

    cloudLayer.appendChild(cloud);

    return cloud;

}

function createClouds(count) {

    for (let i = 0; i < count; i++) {

        clouds.push(
            createCloud(i, count)
        );

    }

}
/* ===========================================================
                    SUN TRANSITION
=========================================================== */

function coverSun() {

    const sun = document.querySelector(".sun");
    const rect = sun.getBoundingClientRect();

    transitionCloud.style.opacity = "1";
    transitionCloud.style.left =
(rect.left - 180) + "px";
    transitionCloud.style.top = (rect.top - 40) + "px";

    requestAnimationFrame(() => {

        transitionCloud.style.left =
            (rect.left - 80) + "px";

    });

}

function uncoverSun() {

    transitionCloud.style.opacity = "0";

}

/* ===========================================================
                        RAIN ENGINE
=========================================================== */

function createRain(count = 350) {

    rainLayer.innerHTML = "";

    rainLayer.style.opacity = "0";

    for (let i = 0; i < count; i++) {

        const drop = document.createElement("div");

        drop.className = "raindrop";

        drop.style.left =
            random(0, window.innerWidth) + "px";

        drop.style.top =
            random(-window.innerHeight, 0) + "px";

        drop.style.height =
            random(12, 28) + "px";

        drop.style.width =
            random(1.5, 2.5) + "px";

        drop.style.opacity =
            random(.35, .9);

        drop.style.animationDuration =
            random(.5, 1.2) + "s";

        drop.style.animationDelay =
            random(-2, 0) + "s";

        const angle = random(10, 18);

        drop.style.transform =
            `rotate(${angle}deg)`;

        rainLayer.appendChild(drop);

    }

    requestAnimationFrame(() => {

        rainLayer.style.transition =
            "opacity 2s ease";

        rainLayer.style.opacity = "1";

    });

}

function clearRain() {

    rainLayer.style.opacity = "0";

    setTimeout(() => {

        rainLayer.innerHTML = "";

    }, 2000);
cloudLayer.classList.remove("hidden");
stormFront.classList.remove("active");
background.classList.remove("dark");
}
function flashLightning(){

    lightning.style.animation =
    "none";

    lightning.offsetHeight;

    lightning.style.animation =
    "lightningFlash .6s";

}
/* ===========================================================
                    WEATHER TRANSITIONS
=========================================================== */

function transitionToRain() {

    document
        .getElementById("storm-front")
        .classList.add("active");

    setTimeout(() => {

        cloudLayer.classList.add("hidden");

    }, 1500);

    setTimeout(() => {

        background.classList.add("dark");

    }, 2500);

    setTimeout(() => {

        createRain(weatherState.rainDensity);

    }, 3500);

}
function transitionToThunder() {

    document
    .getElementById("storm-front")
    .classList.add("active");

    setTimeout(() => {

        createClouds(25);

    }, 800);
    setTimeout(() => {

    cloudLayer.classList.add("hidden");

}, 1000);
    setTimeout(() => {

        background.classList.add("dark");

    }, 1800);

    setTimeout(() => {

        createRain(weatherState.rainDensity);
        setInterval(()=>{

    flashLightning();

},random(4000,7000));

    }, 2500);

}
function renderStorm(state){

    createClouds(20);
    buildStormFront();
    document
        .getElementById("storm-front")
        .classList.add("active");

    setTimeout(()=>{

        cloudLayer.classList.add("hidden");

    },1200);

    setTimeout(()=>{

        background.classList.add("dark");

    },1800);

    setTimeout(()=>{

        createRain(state.rainDensity);

    },2500);

    if(state.thunder){

        setInterval(()=>{

            flashLightning();

        },random(4000,7000));

    }

}
function buildStormFront(){
     slot.innerHTML = "";
    const stormClouds =
        stormFront.querySelectorAll(".storm-cloud");

    stormClouds.forEach((slot,index)=>{

        const cloud =
            stormTemplate.content
            .firstElementChild
            .cloneNode(true);

        slot.appendChild(cloud);

    });

}
/* ===========================================================
                    WEATHER STATES
=========================================================== */
function renderClouds(state){

    cloudLayer.innerHTML="";
    clouds.length=0;

    switch(state.clouds){

        case "none":

            createClouds(0);
            break;

        case "few":

            createClouds(4);
            break;

        case "medium":

            createClouds(8);
            break;

        case "heavy":

            createClouds(14);
            break;

        case "storm":

            break;

    }

}
function startClear(){

    renderClouds(weatherState);

}

function startClouds(){

    renderClouds(weatherState);

}

function startRain() {

    renderStorm(weatherState);

    transitionToRain();

}

function startThunderstorm(){

    renderStorm(weatherState);

}

/* ===========================================================
                    WEATHER CONTROLLER
=========================================================== */

switch (weatherState.type) {

    case "CLEAR":
        startClear();
        break;

    case "PARTLY_CLOUDY":
    case "CLOUDY":
        startClouds();
        break;

    case "OVERCAST":
        startClouds();
        break;

    case "RAIN":
        startRain();
        break;

    case "THUNDER":
        startThunderstorm();
        break;

    case "SNOW":
        startSnow();
        break;

    case "FOG":
        startFog();
        break;

    default:
        startClear();
}

/* ===========================================================
                    WINDOW RESIZE
=========================================================== */

window.addEventListener("resize", () => {

    clouds.length = 0;

    cloudLayer.innerHTML = "";

   switch (weatherState.type) {

    case "CLEAR":
        createClouds(4);
        break;

    case "PARTLY_CLOUDY":
        createClouds(6);
        break;

    case "CLOUDY":
        createClouds(8);
        break;

    case "OVERCAST":
        createStormFront();
        break;

    case "RAIN":
        createStormFront();
        break;

    case "THUNDER":
        createStormFront();
        break;

    default:
        createClouds(4);
}

});
