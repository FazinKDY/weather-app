const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const cityName = document.getElementById('cityName');
const temperature = document.getElementById('temperature');
const condition = document.getElementById('condition');
const humidity = document.getElementById('humidity');
const message = document.getElementById('message');

searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();

    if (city === '') {
        message.textContent = 'Please enter a city name.';
        return;
    }

    fetchWeatherData(city);
});

async function fetchWeatherData(city) {
    const geocodingUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

    try {
        const geocodingResponse = await fetch(geocodingUrl);

        if (!geocodingResponse.ok) {
            throw new Error('City not found');
        }

        const geocodingData = await geocodingResponse.json();

        if (geocodingData.results && geocodingData.results.length > 0) {
            const { name, latitude, longitude } = geocodingData.results[0];

            const apiUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m`;

            return fetchWeather(apiUrl, name);
        } else {
            throw new Error('City not found');
        }

    } catch (error) {
        message.textContent = error.message;
    }
}

function fetchWeather(apiUrl, city) {
    return fetch(apiUrl)
        .then(response => {
            if (!response.ok) {
                throw new Error('Weather data unavailable');
            }

            return response.json();
        })
        .then(data => {
            displayWeatherData(data, city);
        })
        .catch(error => {
            message.textContent = error.message;
        });
}

function displayWeatherData(data, city) {
    cityName.textContent = `City: ${city}`;
    temperature.textContent = `Temperature: ${data.current.temperature_2m} °C`;
    condition.textContent = `Condition: ${data.current.weather_code}`;
    humidity.textContent = `Humidity: ${data.current.relative_humidity_2m}%`;
    message.textContent = '';
}
