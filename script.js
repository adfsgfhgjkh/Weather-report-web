const cityInput = document.getElementById("cityInput");

const searchBtn = document.getElementById("searchBtn");

const errorMessage = document.getElementById("errorMessage");



const cityName = document.getElementById("cityName");

const temperature = document.getElementById("temperature");

const humidity = document.getElementById("humidity");

const windSpeed = document.getElementById("windSpeed");

const weatherCondition = document.getElementById("weatherCondition");



async function getWeather(city) {

    try {

        errorMessage.textContent = "";

        const apiKey = "21a754c5a5d94ee18e873833262605";

        const url =`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=yes`;

        const response = await fetch(url);

        if (!response.ok) {

            throw new Error("City not found");
        }

        const data = await response.json();

        displayWeather(data);

    } catch (error) {

        errorMessage.textContent = error.message;

        clearWeather();
    }
}


function displayWeather(data) {

    cityName.textContent =
        `${data.location.name}, ${data.location.country}`;

    temperature.textContent =
        `Temperature: ${data.current.temp_c} °C`;

    humidity.textContent =
        `Humidity: ${data.current.humidity}%`;

    windSpeed.textContent =
        `Wind Speed: ${data.current.wind_kph} kph`;

    weatherCondition.textContent =
        `Condition: ${data.current.condition.text}`;
}

function clearWeather() {

    cityName.textContent = "";

    temperature.textContent = "";

    humidity.textContent = "";

    windSpeed.textContent = "";

    weatherCondition.textContent = "";
}



searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    if (city !== "") {

        getWeather(city);
    }
});



cityInput.addEventListener("keypress", (event) => {

    if (event.key === "Enter") {

        searchBtn.click();
    }
});