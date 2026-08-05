import { interpretWeather } from "./weatherInterpreter.js";

export function startWeatherEngine(weatherData){

    const state = interpretWeather(weatherData);

    console.log("================================");
    console.log(" WEATHER ENGINE STARTED");
    console.log("================================");

    console.table(state);

    applySky(state);

    applyClouds(state);

    applyRain(state);

    applyLightning(state);
    return state;

}

function applySky(state){

    const background =
    document.querySelector(".background");

    background.classList.remove("dark");

    if(

        state.sky==="dark" ||

        state.sky==="storm"

    ){

        background.classList.add("dark");

    }

}

function applyClouds(state){

    console.log(

        "Cloud Mode :",

        state.clouds

    );

}

function applyRain(state){

    console.log(

        "Rain :",

        state.rain,

        state.rainDensity

    );

}

function applyLightning(state){

    console.log(

        "Lightning :",

        state.thunder

    );

}