const apiKey = "359f8cfcc1b855c4fe712f5bd28869f9"; 

let iconDisplay = document.getElementById("icon");
let button = document.getElementById("searchBtn");
let searchBar = document.getElementById("searchBar");


button.addEventListener("click", () => {
  let city = searchBar.value.trim();
  if (city === "") {
    alert("Enter city name");
    return;
  }
  fetchWeatherData(city);
});


searchBar.addEventListener("keyup", (e) => {
  if (e.key === "Enter") {
    let city = searchBar.value.trim();
    if (city === "") {
      alert("Enter city name");
      return;
    }
    fetchWeatherData(city);
  }
});


async function fetchWeatherData(city) {
  try {
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    let res = await fetch(url);

    if (!res.ok) {
      alert("City not found");
      return;
    }

    let data = await res.json();

    
    let current = {
      city: data.name,
      country: data.sys.country,
      temperature: data.main.temp,
      feels_like: data.main.feels_like,
      humidity: data.main.humidity,
      wind_speed: data.wind.speed,
      wind_direction: data.wind.deg,
      pressure: data.main.pressure,
      weather_main: data.weather[0].main,
      weather_description: data.weather[0].description,
      weather_icon: data.weather[0].icon,
      sunrise: data.sys.sunrise,
      sunset: data.sys.sunset,
      dt: data.dt,
      timezone: data.timezone
    };

    updateUI(current);

  } catch (error) {
    alert("Error: " + error.message);
  }
}


function updateUI(current) {
  let timeZone = current.timezone;

  document.getElementById("time").textContent = formatTime(current.dt, timeZone);

  document.getElementById("sunrise").textContent = formatTime(current.sunrise, timeZone);
  document.getElementById("sunset").textContent = formatTime(current.sunset, timeZone);

  let utc = current.dt * 1000;
let cityDate = new Date(utc + timeZone * 1000);

document.getElementById("date").textContent =
  cityDate.toUTCString().slice(0, 16);

  document.getElementById("city").textContent = current.city;
  document.getElementById("country").textContent = ", " + current.country;

  document.getElementById("temperature").textContent = Math.round(current.temperature) + "°C";
  document.getElementById("feelsLike").textContent = "Feels like: " + Math.round(current.feels_like) + "°C";

  document.getElementById("humidity").textContent = current.humidity + "%";
  document.getElementById("windSpeed").textContent = current.wind_speed + " m/s";
  document.getElementById("windDirection").textContent = current.wind_direction + "°";
  document.getElementById("pressure").textContent = current.pressure + " hPa";

  document.getElementById("weatherCondition").textContent = current.weather_main;
  document.getElementById("descriptionWeather").textContent = current.weather_description;

  iconDisplay.src = `https://openweathermap.org/img/wn/${current.weather_icon}@2x.png`;
}


function formatTime(timestamp, offset) {
  const utc = timestamp * 1000;

  const cityTime = new Date(utc + offset * 1000);

  return cityTime.getUTCHours().toString().padStart(2, "0") + ":" +
         cityTime.getUTCMinutes().toString().padStart(2, "0") + ":" +
         cityTime.getUTCSeconds().toString().padStart(2, "0");
}

fetchWeatherData("Delhi");