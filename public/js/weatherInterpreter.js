export function interpretWeather(data){

    const main =
        data.weather[0].main.toLowerCase();

    const description =
        data.weather[0].description.toLowerCase();

    const icon =
        data.weather[0].icon;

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

        night:icon.endsWith("n")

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

        }

        else{

            state.type="OVERCAST";
            state.sky="dark";
            state.clouds="storm";
            state.sun=false;

        }

        return state;

    }

    if(main==="drizzle"){

        state.type="DRIZZLE";
        state.sky="dark";
        state.clouds="storm";
        state.sun=false;
        state.rain=true;
        state.rainDensity=250;

        return state;

    }

    if(main==="rain"){

        state.type="RAIN";
        state.sky="dark";
        state.clouds="storm";
        state.sun=false;
        state.rain=true;
        state.rainDensity=400;

        return state;

    }

    if(main==="thunderstorm"){

        state.type="THUNDER";

        state.sky="storm";

        state.clouds="storm";

        state.sun=false;

        state.rain=true;

        state.rainDensity=700;

        state.thunder=true;

        return state;

    }

    if(main==="snow"){

        state.type="SNOW";

        state.snow=true;

        state.sun=false;

        return state;

    }

    if(

        main==="mist" ||

        main==="fog" ||

        main==="haze"

    ){

        state.type="FOG";

        state.fog=true;

        state.sun=false;

        return state;

    }

    return state;

}