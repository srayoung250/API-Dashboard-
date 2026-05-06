// Fox images
const foxButton = document.getElementById("get-fox-image"),
  foxDiv = document.getElementById("fox-output");

async function getFox() {
  const response = await fetch("https://randomfox.ca/floof/");
  const data = await response.json();
  console.log(data);

  // clear previous image
  foxDiv.innerHTML = "";

  // create the image to be in the div
  const img = document.createElement("img");
  img.src = data.image;

  // Append the image to the container
  foxDiv.appendChild(img);
}
foxButton.addEventListener("click", getFox);

//Cat Facts
const catDiv = document.getElementById("cat-output"),
  catButton = document.getElementById("get-cat-fact");

async function getCatFact() {
  const response = await fetch("https://meowfacts.herokuapp.com/");
  const data = await response.json();
  console.log(data);
  catDiv.innerHTML = "";
  const fact = document.createElement("p");
  fact.innerHTML = `<h3>${data.data[0]}</h3>`;
  catDiv.appendChild(fact);
}
catButton.addEventListener("click", getCatFact);

//Joke API
const jokeButton = document.getElementById("get-joke"),
  jokeDiv = document.getElementById("joke-output");

async function getJoke() {
  const response = await fetch(
    "https://official-joke-api.appspot.com/random_joke",
  );
  const data = await response.json();
  console.log(data);
  jokeDiv.innerHTML = "";
  const jokeText = document.createElement("p");
  jokeText.innerHTML = `<h2>${data.setup} ... ${data.punchline}</h2>`;
  jokeDiv.appendChild(jokeText);
}
jokeButton.addEventListener("click", getJoke);

// Starwars Search
const swButton = document.getElementById("get-sw-data"),
  swDiv = document.getElementById("sw-output"),
  swInput = document.getElementById("starwars-api"),
  swCategory = document.getElementById("sw-category");

async function getNameFromUrl(url) {
  if (!url) return "Unknown";

  try {
    const response = await fetch(url);
    const data = await response.json();

    // Most Star Wars API results store the name in result.properties.name
    // We use a fallback || to catch .title if it's a film
    return data.result.properties.name || data.result.properties.title;
  } catch (error) {
    console.error("Link reading error:", error);
    return "Unknown Data";
  }
}

async function starwarsSearch() {
  const searchTerm = swInput.value;
  const category = swCategory.value;

  if (!searchTerm) {
    swDiv.innerText = "Enter a name to search!";
    return;
  }
  try {
    const response = await fetch(
      `https://www.swapi.tech/api/${category}/?name=${searchTerm}`,
    );
    const data = await response.json();
    console.log(data);

    swDiv.innerHTML = "";

    if (data.result && data.result.length > 0) {
      const item = data.result[0].properties;
      const swText = document.createElement("p");

      if (category === "people") {
        const homeworldName = await getNameFromUrl(item.homeworld);
        const craftOwned = await Promise.all(
          item.starships.map((url) => getNameFromUrl(url)),
        );
        swDiv.innerHTML = `
        <h4>Birth: ${item.birth_year}</h4>
        <p>Eye Color: ${item.eye_color}</p>
        <p>Gender: ${item.gender}</p>
        <p>Height: ${item.height}cm, ${(item.height * 0.0328).toFixed(2)}ft</p>
        <p>Homeworld: ${homeworldName}</p>
        <p>Craft Owned: ${craftOwned}</p>`;
      } else if (category === "planets") {
        swText.innerHTML = `<h4>Planet: ${item.name}</h4>
        <p>Climate: ${item.climate}</p>
        <p>Gravity: ${item.gravity}</p>
        <p>Rotation Period: ${item.rotation_period}</p> 
        <p>Terrain: ${item.terrain}</p> 
        <p>Population: ${item.population}</p>`;
      } else if (category === "vehicles") {
        swText.innerHTML = `<h3>Vehicle: ${item.name}</h3>
        <p>Model: ${item.model}</p>
        <p>Manufacturer: ${item.manufacturer}</p>
        <p>Speed: ${item.max_atmosphering_speed}kmh, ${item.max_atmosphering_speed / 1.6}mph</p>`;
      } else if (category === "films") {
        swText.innerText = `Movie: ${item.title} | Director: ${item.director}`;
      } else if (category === "starships") {
        swText.innerHTML = `<h3>Starship: ${item.name}</h3>
        <p>Model: ${item.model}</p>
        <p>Manufacturer: ${item.manufacturer}</p>
        <p>Speed: ${item.max_atmosphering_speed}kmh, ${item.max_atmosphering_speed / 1.6}mph</p>
        <p>Length: ${item.length}m, ${(item.length * 3.28).toFixed(2)}ft</p>`;
      }
      swDiv.appendChild(swText);
    } else {
      swDiv.innerText = "Nothing found in that sector of the galaxy.";
    }
  } catch (error) {
    console.error("Search error:", error);
    swDiv.innerText = "Error connecting to the Jedi Archives.";
  }
}
swButton.addEventListener("click", starwarsSearch);

// Weather Data
const weatherButton = document.getElementById("get-weather"),
  weatherDiv = document.getElementById("weather-output"),
  cityInput = document.getElementById("city-input");

async function getWeather() {
  const query = cityInput.value;
  if (!query) return;

  try {
    const geoResponse = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${query}&count=1&language=en&format=json`,
    );
    const geoData = await geoResponse.json();
    weatherDiv.innerText = "Searching the skies...";

    if (!geoData.results || geoData.results.length === 0) {
      weatherDiv.innerText = "Location not Found";
      return;
    }

    const { latitude, longitude, name, admin1 } = geoData.results[0];
    const weatherResponse = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m`,
    );
    const weatherData = await weatherResponse.json();
    const tempCelsius = weatherData.current.temperature_2m;
    const tempfahrenheit = tempCelsius * 1.8 + 32;
    const wind = weatherData.current.wind_speed_10m;

    weatherDiv.innerHTML = `
      <h3>${name}, ${admin1 || ""}</h3>
      <p>Temperature: ${tempfahrenheit.toFixed(1)}°F</p>
      <p>Wind Speed: ${wind} km/h</p>
    `;
  } catch (error) {
    console.error("Weather error:", error);
    weatherDiv.innerText = "Error fetching weather data.";
  }
}
weatherButton.addEventListener("click", getWeather);

// Movie Database
const movieInput = document.getElementById("movie-input"),
  movieButton = document.getElementById("movie-button"),
  movieDiv = document.getElementById("movies-output"),
  apiKey = "008ba90478a60f94de161c4ca9642632";

async function getMovie() {
  const searchTerm = movieInput.value;
  if (!searchTerm) {
    movieDiv.innerText = "Please enter a movie title!";
    return;
  }
  const url = `https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&query=${encodeURIComponent(searchTerm)}`;
  try {
    const response = await fetch(url);
    const data = await response.json();

    console.log(data);

    if (data.results && data.results.length > 0) {
      const movie = data.results[0];
      const title = document.createElement("h3");
      const date = document.createElement("p");
      const poster = document.createElement("img");
      movieDiv.innerHTML = `<h2>${movie.title}<h2>
      <h3>Released: ${movie.release_date}<h3>
      <p>Overview: ${movie.overview}<p>`;
      poster.src = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;
      poster.alt = movie.title;
      poster.style.width = "200px";

      movieDiv.appendChild(title);
      movieDiv.appendChild(date);
      movieDiv.appendChild(poster);
    } else {
      movieDiv.innerText = "No movies found. Check Your spelling!";
    }
  } catch (error) {
    console.log(error);
  }
}
movieButton.addEventListener("click", getMovie);

//Git hub Userlookup
const userLookup = document.getElementById("user-input"),
  userButton = document.getElementById("get-user"),
  userDiv = document.getElementById("github-output");

async function getUser() {
  const searchTerm = userLookup.value;
  if (!searchTerm) {
    userDiv.innerText = "Please enter a username!";
    return;
  }
  const url = `https://api.github.com/users/${searchTerm}`;
  const response = await fetch(url);
  const data = await response.json();
  userDiv.innerText = "Searching Github...";
  console.log(data);

  if (response.ok) {
    userDiv.innerHTML = `<img src="${data.avatar_url}" width="100">
    <h3>${data.name}</h3>
    <h4>${data.bio}<h4>
    <a href="${data.html_url || "no url available"}">Link to Gitub Profile</a>
    <a href="${data.subscriptions_url || "no url available"}">Subscribe</a>`;
  } else {
    userDiv.innerText = "No user's found. Check Your spelling!";
  }
}

userButton.addEventListener("click", getUser);

//Currency Rates
const apiCurrencyKey = "60d25ee573a6e3864ffbe14b",
  currencyFrom = document.getElementById("currency-from"),
  currencyTo = document.getElementById("currency-to"),
  getRates = document.getElementById("get-rates"),
  ratesDiv = document.getElementById("currency-output");

async function getExchangeRate() {
  const currencyFromExchange = currencyFrom.value.trim().toUpperCase();
  const currencyToExchange = currencyTo.value.trim().toUpperCase();

  if (!currencyToExchange || !currencyFromExchange) {
    ratesDiv.innerText = "Please input all fields!";
    return;
  }

  try {
    const url = `https://v6.exchangerate-api.com/v6/${apiCurrencyKey}/latest/${currencyFromExchange}`;
    ratesDiv.innerText = "Finding Rates...";
    const response = await fetch(url);
    const data = await response.json();

    console.log(data);

    if (response.ok) {
      const rate = data.conversion_rates[currencyToExchange];
      ratesDiv.innerHTML = `<h3> 1 ${currencyFromExchange} = ${rate.toFixed(2)} ${currencyToExchange}</h3>`;
    } else {
      ratesDiv.innerText = "Error fetching rates. Please try again.";
    }
  } catch (error) {
    console.error("Fetch error", error);
    ratesDiv.innerText = "connection failed!";
  }
}
getRates.addEventListener("click", getExchangeRate);
