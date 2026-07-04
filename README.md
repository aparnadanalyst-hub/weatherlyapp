# WEATHERLY

WEATHERLY is a static client-side weather app built with HTML, CSS, and vanilla JavaScript. It fetches current weather conditions for a city and country using the OpenWeatherMap Current Weather API.

## Files

- `index.html`
- `styles.css`
- `script.js`

## Features

- Free-text inputs for API key, city, and country
- Current temperature, condition, humidity, and wind speed
- Weather condition icon from OpenWeatherMap
- Responsive minimalist interface for mobile, tablet, and desktop
- Friendly inline validation and error handling

## How to run

1. Get an API key from OpenWeatherMap.
2. Open `index.html` in a browser.
3. Enter your API key, city, and country.
4. Click `Get Weather`.

## Notes

- The app is fully client-side, so the API key is entered directly in the page and sent from the browser.
- Results use metric units (`degrees C` and `m/s`).
- If a city lookup fails, verify the spelling and country input.
