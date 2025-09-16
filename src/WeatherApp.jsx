import SearchBox from "./SearchBox"; 
import InfoBox from "./infoBox";
import { useState } from "react";

export default function WeatherApp(){
const [weatherInfo, setWeatherInfo]=useState({

     city: "Enter City name",
    feelslike: 0,
    temp: 0,
    tempMin: 0,
    tempMax: 0,
    humidity: 0,
    weather: "haze",
});


let updateInfo=(newInfo)=>{
    setWeatherInfo(newInfo);
}
    return (
        <div style={{textAlign:"center"}}> 
            <h2>Weather App by Delta</h2>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    )

}