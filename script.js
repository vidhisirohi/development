// API Key
const apiKey = "0c612b5b3253708e9502c85844c64d31";

// DOM Elements
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");
const weatherIcon = document.getElementById("weatherIcon");

const weatherInfo = document.getElementById("weatherInfo");
const loading = document.getElementById("loading");
const error = document.getElementById("error");


// Fetch Weather Function
async function getWeather(city) {

    loading.classList.remove("hidden");

    weatherInfo.classList.add("hidden");
    error.classList.add("hidden");

    try {

        // URL INSIDE FUNCTION
        const url =
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

        const response = await fetch(url);

        const data = await response.json();

        console.log(data);

        if (data.cod != 200) {
            throw new Error("City not found");
        }

        // Update UI
        cityName.innerText = data.name;

        temperature.innerText =
        `${Math.round(data.main.temp)}°C`;

        condition.innerText =
        data.weather[0].main;

        humidity.innerText =
        `${data.main.humidity}%`;

        windSpeed.innerText =
        `${data.wind.speed} km/h`;

        // Weather Icon
        const iconCode = data.weather[0].icon;

        weatherIcon.src =
        `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

        weatherInfo.classList.remove("hidden");

    }

    catch (err) {

        console.log(err);

        error.classList.remove("hidden");
    }

    finally {

        loading.classList.add("hidden");
    }
}


// Search Button
searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    if (city !== "") {
        getWeather(city);
    }
});


// Enter Key Support
cityInput.addEventListener("keypress", (e) => {

    if (e.key === "Enter") {

        const city = cityInput.value.trim();

        if (city !== "") {
            getWeather(city);
        }
    }
});


// Default Weather
window.addEventListener("load", () => {
    getWeather("Delhi");
});