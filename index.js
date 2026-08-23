import express from "express";
import dotenv from "dotenv";
import axios from "axios";

dotenv.config();

const app = express();
const port = 3000;
const API_URL = "https://api.openweathermap.org/data/2.5/weather";
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.get("/",(req,res)=>{
    res.render("index",{
        weather:null,
        sunrise: null,
        sunset: null,
        error: null
    });
});

app.post("/weather",async(req,res)=>{
        const city = req.body.city;

    try {
        const result = await axios.get(API_URL, {
            params: {
                q: city,
                appid: process.env.API_KEY,
                units: "metric"
            }
        });
        const sunrise = new Date(result.data.sys.sunrise * 1000).toLocaleTimeString();
        const sunset = new Date(result.data.sys.sunset * 1000).toLocaleTimeString();
        res.render("index", {
            weather: result.data,
            sunrise,
            sunset,
            error:null
        });

    } catch (err) {
        console.log(err.response?.data || err.message);

         res.render("index", {
            weather: null,
            sunrise:null,
            sunset:null,
            error: `No weather data found for "${city}". Please check the spelling.`
        });
    }
});


app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
