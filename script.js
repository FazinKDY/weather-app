const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const cityName = document.getElementById('cityName');
const temperature = document.getElementById('temperature');
const condition = document.getElementById('condition');
const humidity = document.getElementById('humidity');
const message = document.getElementById('message');
const windSpeed = document.getElementById('windSpeed');

searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();

    if (city === '') {
        message.textContent = 'Please enter a city name.';
        return;
    }
    temperature.textContent = '';
    condition.textContent = '';
    humidity.textContent = '';
    windSpeed.textContent = '';
    cityName.textContent = '';

    message.textContent = 'Fetching weather data...';

    fetchWeatherData(city);
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        searchBtn.click();
    }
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

function getWeatherDescription(code) {
    switch (code) {
        case 0:
            return 'Clear sky';
        case 1:
            return 'Mainly clear';
        case 2:
            return 'Partly cloudy';
        case 3:
            return 'Overcast';
        case 45:
            return 'Fog';
        case 48:
            return 'Depositing rime fog';
        case 51:
            return 'Light drizzle';
        case 53:
            return 'Moderate drizzle';
        case 55:
            return 'Dense drizzle';
        case 56:
            return 'Light freezing drizzle';
        case 57:
            return 'Dense freezing drizzle';
        case 61:
            return 'Slight rain';
        case 63:
            return 'Moderate rain';
        case 65:
            return 'Heavy rain';
        case 66:
            return 'Light freezing rain';
        case 67:
            return 'Heavy freezing rain';
        case 71:
            return 'Slight snow fall';
        case 73:
            return 'Moderate snow fall';
        case 75:
            return 'Heavy snow fall';
        case 77:
            return 'Snow grains';
        case 80:
            return 'Slight rain showers';
        case 81:
            return 'Moderate rain showers';
        case 82:
            return 'Violent rain showers';
        case 85:
            return 'Slight snow showers';
        case 86:
            return 'Heavy snow showers';
        case 95:
            return 'Thunderstorm';
        case 96:
            return 'Thunderstorm with slight hail';
        case 99:
            return 'Thunderstorm with heavy hail';
        default:
            return 'Unknown';
    }
};

function fetchWeather(apiUrl, city) {
    message.textContent = 'Fetching weather data...';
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
    condition.textContent = `Condition: ${getWeatherDescription(data.current.weather_code)}`;
    humidity.textContent = `Humidity: ${data.current.relative_humidity_2m}%`;
    windSpeed.textContent = `Wind Speed: ${data.current.wind_speed_10m} km/h`;
    message.textContent = '';
}