const apiKey = "938c5612c1624e144326bf93387b3d87"; 
const btn = document.getElementById("getWeather");
const cityInput = document.getElementById("city");
const weatherCard = document.getElementById("weatherCard");

async function getWeather() {
    const city = cityInput.value;
    if (!city) {
        weatherCard.innerHTML = "Please enter a city name.";
        return;
    }

    weatherCard.innerHTML = "Loading...";

    try {
        const res = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );
        if (!res.ok) throw new Error("City not found");

        const data = await res.json();

        weatherCard.innerHTML = `
            <h2>${data.name}, ${data.sys.country}</h2>
            <p>Temperature: ${data.main.temp} °C</p>
            <p>Weather: ${data.weather[0].main}</p>
            <p>Wind Speed: ${data.wind.speed} m/s</p>
        `;
    } catch (err) {
        weatherCard.innerHTML = "City not found. Please try again.";
    }
}

btn.addEventListener("click", getWeather);
