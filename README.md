# Weather App

A simple, responsive weather application that lets users search for a city and view its current weather conditions.

## Screenshot

![Weather App screenshot](images/model.png)

## Features

- Search for any city by name
- Get current temperature in degrees Celsius
- View weather conditions and a human-readable description
- Check relative humidity
- Check wind speed in kilometers per hour
- Submit searches with the Search button or the Enter key
- Display loading and error messages

## How It Works

The app uses the Open-Meteo APIs:

1. The city name is sent to the Open-Meteo Geocoding API to find its latitude and longitude.
2. The coordinates are sent to the Open-Meteo Forecast API to retrieve current weather data.
3. The temperature, weather code, humidity, and wind speed are displayed in the weather card.

No API key is required.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Open-Meteo Geocoding API
- Open-Meteo Forecast API

## Usage

1. Enter a city name in the search field.
2. Select **Search** or press **Enter**.
3. Review the city name, temperature, condition, humidity, and wind speed.

## Project Structure

```text
weather-app/
├── index.html
├── style.css
├── script.js
├── README.md
└── images/
    ├── model.tiff
    └── model.png
```
