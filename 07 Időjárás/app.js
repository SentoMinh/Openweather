const APIKey = 'e2d2e85e0f4624e1f634ab4e592b6bac';
const description = document.getElementById('description');
const temperature = document.getElementById('temperature');
const weatherIcon = document.getElementById('weather-icon');
const form = document.querySelector('form');

fetchWeatherData()

async function fetchWeatherData() {
    let city = document.getElementById("city").value;
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${APIKey}&units=metric`;

    try {

        const response = await fetch(apiUrl);

        if (!response.ok) {
            throw new Error('Status code: ' + response.status);
        }

        const data = await response.json();

        description.textContent = data.weather[0].description;
        temperature.textContent = data.main.temp;
        weatherIcon.src = `https://openweathermap.org/img/w/${data.weather[0].icon}.png`;
    } catch (error) {
        alert(error);
    }

}

form.onsubmit = function(e) {

    e.preventDefault();
    fetchWeatherData();
    city.focus();

}