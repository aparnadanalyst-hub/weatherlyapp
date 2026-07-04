const form = document.getElementById("weather-form");
const apiKeyInput = document.getElementById("apiKey");
const cityInput = document.getElementById("city");
const countryInput = document.getElementById("country");
const message = document.getElementById("form-message");
const submitButton = form.querySelector("button[type='submit']");
const weatherPanel = document.getElementById("weather-panel");
const emptyState = document.getElementById("empty-state");
const weatherCard = document.getElementById("weather-card");

const locationLabel = document.getElementById("location-label");
const temperatureLabel = document.getElementById("temperature");
const conditionLabel = document.getElementById("condition");
const humidityLabel = document.getElementById("humidity");
const windLabel = document.getElementById("wind");
const conditionIcon = document.getElementById("condition-icon");

const API_BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const apiKey = apiKeyInput.value.trim();
  const city = cityInput.value.trim();
  const country = countryInput.value.trim();

  if (!apiKey || !city || !country) {
    setMessage("Enter your API key, city, and country before requesting weather.", "error");
    return;
  }

  setLoadingState(true);
  setMessage("Fetching current weather...", "success");

  try {
    const weatherData = await fetchWeather(apiKey, city, country);
    renderWeather(weatherData);
    setMessage("Weather updated successfully.", "success");
  } catch (error) {
    showEmptyState();
    setMessage(error.message || "Unable to fetch weather data right now.", "error");
  } finally {
    setLoadingState(false);
  }
});

async function fetchWeather(apiKey, city, country) {
  const query = `${city},${country}`;
  const url = new URL(API_BASE_URL);

  url.searchParams.set("q", query);
  url.searchParams.set("appid", apiKey);
  url.searchParams.set("units", "metric");

  let response;

  try {
    response = await fetch(url);
  } catch {
    throw new Error("Network error. Check your connection and try again.");
  }

  const data = await parseJson(response);

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error("API key rejected. Confirm the OpenWeatherMap key and try again.");
    }

    if (response.status === 404) {
      throw new Error("Location not found. Check the city and country spelling and try again.");
    }

    throw new Error(data.message ? formatApiMessage(data.message) : "Weather request failed.");
  }

  return data;
}

async function parseJson(response) {
  try {
    return await response.json();
  } catch {
    return {};
  }
}

function renderWeather(data) {
  const weather = data.weather && data.weather[0] ? data.weather[0] : {};
  const iconCode = weather.icon || "01d";
  const countryCode = data.sys && data.sys.country ? data.sys.country : "";

  locationLabel.textContent = `${data.name}${countryCode ? `, ${countryCode}` : ""}`;
  temperatureLabel.textContent = `${Math.round(data.main.temp)}°C`;
  conditionLabel.textContent = weather.main || "Unknown";
  humidityLabel.textContent = `${data.main.humidity}%`;
  windLabel.textContent = `${data.wind.speed} m/s`;
  conditionIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  conditionIcon.alt = weather.description ? `${weather.description} icon` : "Weather icon";

  weatherCard.hidden = false;
  emptyState.hidden = true;
  weatherPanel.classList.remove("is-empty");
}

function showEmptyState() {
  weatherCard.hidden = true;
  emptyState.hidden = false;
  weatherPanel.classList.add("is-empty");
}

function setMessage(text, type) {
  message.textContent = text;
  message.classList.remove("is-error", "is-success");

  if (type === "error") {
    message.classList.add("is-error");
  }

  if (type === "success") {
    message.classList.add("is-success");
  }
}

function setLoadingState(isLoading) {
  submitButton.disabled = isLoading;
  submitButton.textContent = isLoading ? "Loading..." : "Get Weather";
}

function formatApiMessage(rawMessage) {
  const normalized = String(rawMessage).trim();

  if (!normalized) {
    return "Weather request failed.";
  }

  return normalized.charAt(0).toUpperCase() + normalized.slice(1);
}
