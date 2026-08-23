import { startWeatherEngine } from "./weatherEngine.js";

const background = document.querySelector(".background");
const cloudLayer = document.getElementById("cloud-layer");
const rainLayer = document.getElementById("rain-layer");
const lightning = document.getElementById("lightning");
const stormFront = document.getElementById("storm-front");
const weatherData = readWeatherData();
const weatherState = startWeatherEngine(weatherData);

let lightningTimer = null;
let resizeTimer = null;
let sceneGeneration = 0;

function readWeatherData() {
    try {
        return JSON.parse(background?.dataset.weather || "{}");
    } catch {
        return {};
    }
}

function random(min, max) {
    return Math.random() * (max - min) + min;
}

function clearScene() {
    sceneGeneration += 1;
    if (lightningTimer) {
        clearTimeout(lightningTimer);
        lightningTimer = null;
    }
    cloudLayer.replaceChildren();
    rainLayer.replaceChildren();
    lightning.classList.remove("active");
    stormFront.classList.remove("active");
    background.className = "background";
    background.dataset.scene = weatherState.type.toLowerCase();
}

function cloudCount(mode) {
    return { none: 0, few: 3, medium: 5, heavy: 7, storm: 8 }[mode] ?? 0;
}

function createCloud(index, mode) {
    const cloud = document.createElement("div");
    const assets = ["big_cloud1.png", "small_cloud.png", "wide_cloud.png"];
    const asset = assets[(index + Math.floor(Math.random() * assets.length)) % assets.length];
    const scale = mode === "heavy" || mode === "storm" ? random(.72, 1.28) : random(.48, .9);
    const depth = Math.random();
    cloud.className = "scene-cloud";
    cloud.style.backgroundImage = `url("/images/${asset}")`;
    cloud.style.left = `${random(-18, 88)}vw`;
    cloud.style.top = `${random(4, mode === "storm" ? 42 : 52)}vh`;
    cloud.style.width = `${random(220, 470) * scale}px`;
    cloud.style.height = `${random(100, 210) * scale}px`;
    cloud.style.opacity = `${mode === "storm" ? random(.48, .78) : random(.28, .7)}`;
    cloud.style.zIndex = `${depth < .45 ? 1 : 3}`;
    cloud.style.filter = `blur(${depth < .35 ? 2 : 0}px) brightness(${mode === "storm" ? random(.45, .7) : random(.8, 1.05)})`;
    cloud.style.animationDuration = `${random(95, 190)}s`;
    cloud.style.animationDelay = `${random(-160, 0)}s`;
    cloudLayer.appendChild(cloud);
}

function renderClouds(mode) {
    const count = cloudCount(mode);
    for (let index = 0; index < count; index += 1) {
        createCloud(index, mode);
    }
}

function createParticles(count, kind) {
    const fragment = document.createDocumentFragment();
    for (let index = 0; index < count; index += 1) {
        const particle = document.createElement("i");
        particle.className = kind === "snow" ? "snowflake" : "raindrop";
        particle.style.left = `${random(-4, 104)}vw`;
        particle.style.top = `${random(-110, 0)}vh`;
        particle.style.animationDelay = `${random(-4, 0)}s`;
        particle.style.animationDuration = kind === "snow" ? `${random(7, 15)}s` : `${random(.65, 1.35)}s`;
        if (kind === "snow") {
            const size = random(3, 10);
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.opacity = random(.45, .9);
            particle.style.setProperty("--drift", `${random(-80, 80)}px`);
        } else {
            particle.style.height = `${random(14, 34)}px`;
            particle.style.width = `${random(1, 2.6)}px`;
            particle.style.opacity = random(.48, .92);
            particle.style.setProperty("--drift", `${random(12, 34)}px`);
        }
        fragment.appendChild(particle);
    }
    rainLayer.appendChild(fragment);
}

function renderFog() {
    const fog = document.createElement("div");
    fog.className = "fog-layer";
    rainLayer.appendChild(fog);
}

function scheduleLightning(generation) {
    lightningTimer = setTimeout(() => {
        if (generation !== sceneGeneration) return;
        lightning.classList.remove("active");
        void lightning.offsetWidth;
        lightning.classList.add("active");
        scheduleLightning(generation);
    }, random(4200, 9000));
}

function renderScene() {
    clearScene();
    const generation = sceneGeneration;
    background.dataset.scene = weatherState.type.toLowerCase();
    background.classList.toggle("night", weatherState.night);
    renderClouds(weatherState.clouds);
    if (weatherState.rain) createParticles(weatherState.rainDensity, "rain");
    if (weatherState.snow) createParticles(95, "snow");
    if (weatherState.fog) renderFog();
    if (weatherState.thunder) scheduleLightning(generation);
}

renderScene();

window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(renderScene, 180);
});
