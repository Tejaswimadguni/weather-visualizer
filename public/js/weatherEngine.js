import { interpretWeather } from "./weatherInterpreter.js";

export function startWeatherEngine(weatherData){

    const state = interpretWeather(weatherData);

    applySceneClass(state);
    return state;

}

function applySceneClass(state){
    const background = document.querySelector(".background");
    if (background) {
        background.dataset.scene = state.type.toLowerCase();
    }
}