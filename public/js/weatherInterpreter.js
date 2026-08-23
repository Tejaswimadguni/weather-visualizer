export function interpretWeather(data){

    const weather = Array.isArray(data?.weather) ? data.weather[0] || {} : {};
    const main = String(weather.main || "Clear").toLowerCase();
    const description = String(weather.description || "clear sky").toLowerCase();
    const icon = String(weather.icon || "01d");

    const state = {

        type:"CLEAR",

        sky:"clear",

        clouds:"none",

        rain:false,

        rainDensity:0,

        thunder:false,

        fog:false,

        snow:false,

        sun:true,

        night:icon.endsWith("n"),
        intensity:"none"

    };

    if(main==="clear"){

        return state;

    }

    if(main==="clouds"){

        if(description.includes("few")){

            state.type="FEW_CLOUDS";
            state.clouds="few";

        }

        else if(description.includes("scattered")){

            state.type="SCATTERED";
            state.clouds="medium";

        }

        else if(description.includes("broken")){

            state.type="BROKEN";
            state.sky="cloudy";
            state.clouds="heavy";
            state.sun=false;

        }

        else{

            state.type="OVERCAST";
            state.sky="cloudy";
            state.clouds="heavy";
            state.sun=false;

        }

        return state;

    }

    if(main==="drizzle"){

        state.type="DRIZZLE";
        state.sky="rain";
        state.clouds="heavy";
        state.sun=false;
        state.rain=true;
        state.rainDensity=250;
        state.intensity="light";

        return state;

    }

    if(main==="rain"){

        state.type="RAIN";
        state.sky="rain";
        state.clouds="heavy";
        state.sun=false;
        state.rain=true;
        state.rainDensity=description.includes("heavy") ? 480 : 330;
        state.intensity=description.includes("heavy") ? "heavy" : "moderate";

        return state;

    }

    if(main==="thunderstorm"){

        state.type="THUNDER";

        state.sky="storm";

        state.clouds="storm";

        state.sun=false;

        state.rain=true;

        state.rainDensity=460;
        state.intensity="heavy";

        state.thunder=true;

        return state;

    }

    if(main==="snow"){

        state.type="SNOW";

        state.snow=true;
        state.sky="snow";
        state.clouds="medium";
        state.rainDensity=90;

        state.sun=false;

        return state;

    }

    if(

        main==="mist" ||

        main==="fog" ||

        main==="haze" ||
        main==="smoke" ||
        main==="dust" ||
        main==="sand" ||
        main==="ash" ||
        main==="squall" ||
        main==="tornado"

    ){

        state.type="FOG";

        state.fog=true;
        state.sky = main === "haze" || main === "smoke" ? "haze" : "fog";

        state.sun=false;

        return state;

    }

    return state;

}