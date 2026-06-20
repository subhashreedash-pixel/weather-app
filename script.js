const apiKey = "YOUR_API_KEY_HERE"; // <-- Replace this

async function getWeather() {
  const city = document.getElementById("cityInput").value;

  const loading = document.getElementById("loading");
  const error = document.getElementById("error");
  const result = document.getElementById("result");

  loading.innerText = "Loading...";
  error.innerText = "";
  result.innerHTML = "";

  if (city === "") {
    loading.innerText = "";
    error.innerText = "Please enter a city name";
    return;
  }

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();

    loading.innerText = "";

    result.innerHTML = `
      <h2>${data.name}</h2>
      <p>🌡 Temperature: ${data.main.temp} °C</p>
      <p>🌥 Weather: ${data.weather[0].description}</p>
      <p>💧 Humidity: ${data.main.humidity}%</p>
      <p>🌬 Wind: ${data.wind.speed} m/s</p>
    `;

  } catch (err) {
    loading.innerText = "";
    error.innerText = err.message;
  }
}