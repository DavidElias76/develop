
// this code needs to be runned into a server
// need to install node.js into the weather app folder and get the html file running from it
const buttonPressed = document.querySelector('.pressBtn');
const words = document.querySelector('.words');
const cityList = ["New York", "Los Angeles", "Chicago", "Paris", "Tokyo", "London"]; // array of cities that have the api data

// get all the span elements from the dom 
const getButtonWeather = document.getElementById("get-weather-btn"); //get the weather button
const weatherIcon = document.getElementById("weather-icon");
const mainTemperature = document.getElementById("main-temperature");
const feelsLikeElement = document.getElementById("feels-like");
const humidityElement = document.getElementById("humidity");
const windSpeed = document.getElementById("wind");
const windGust = document.getElementById("wind-gust");
const mainWeather = document.getElementById("weather-main");
const locationElement = document.getElementById("location");

let p = document.createElement('p');
words.appendChild(p);
// let wordsSpoken; // going to store the words that have been spoken

// Check for SpeechRecognition API support
window.SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if (!window.SpeechRecognition) {
  alert("Speech Recognition is not supported in this browser. Please use Google Chrome or Edge.");
} else {
  const recognition = new SpeechRecognition();
  recognition.interimResults = true;   // Capture speech as you speak
  recognition.continuous = true;       // Keep listening until you stop
  recognition.lang = 'en-US';          // Language set to English

  // Capture speech result
  recognition.addEventListener("result", (e) => {

    const transcript = Array.from(e.results)
      .map(result => result[0])
      .map(result => result.transcript)
      .join('');

    console.log("Recognized speech:", transcript);
    p.textContent = transcript; // Display speech in the <p>

    getCity(transcript) // pass the string text as the an argument

  });
 
  // Start recognition when button is pressed
  buttonPressed.addEventListener('mousedown', () => {
    recognition.start(); // start speaking
  });

  // Stop recognition when button is released
  buttonPressed.addEventListener('mouseup', () => {
    recognition.stop();// stop speaking
    console.log("Speech recognition stopped.");
  });
}

// pass the wordspoken to check if theee is matching word with the citylist array 
function getCity(wordsSpoken) {

  if (!wordsSpoken || typeof wordsSpoken !== "string") {
    console.error("❌ Error: wordsSpoken is not a valid string:", wordsSpoken);
    return null;
  }
  // // Convert speech to lowercase for case-insensitive matching
  // const spoken = wordsSpoken.toLowerCase(); // convert the text to lowercase

  // Find the first city that appears in the spoken words
  const foundCity = cityList.find(city => wordsSpoken.includes(city));

  if (foundCity) {
    console.log("City found:", foundCity); // city has been found
    const cityName = foundCity.toLowerCase().trim(); // change the city name to lowercase and remove any spaces before being passed to the getWeatherData
    console.log(cityName);
    getWeatherData(cityName) // pass the city name as an argument to the weather of the city
  } else {
    console.log("No city found");
  }
}

// get the data of the city 
async function getWeatherData(city){
  try{
      const response = await fetch(`https://weather-proxy.freecodecamp.rocks/api/city/${city}`); // get the data fron the api
      console.log(response)
      const data = await response.json() // convert the data to json format 
      showWeatherData(data)

  }catch(error){
      console.error("Could not fetch the data", error);
  }
}

// show weather data
function showWeatherData(weatherData){
  const {
    weather: [{ icon, main: weatherCondition }],
    main: { temp, feels_like, humidity },
    wind: { speed, gust },
    name: cityArea
  } = weatherData;

    weatherIcon.src = icon;
    mainTemperature.textContent = ` Main Temperature: ${temp.toFixed(1)} °C`;
    feelsLikeElement.textContent = ` Feels-Like: ${feels_like.toFixed(1)} °C`;
    humidityElement.textContent = ` Humidity: ${humidity}%`;
    windSpeed.textContent = ` Wind Speed: ${speed} m/s`;
    windGust.textContent = `wind Gust: ${gust ?? "Not available"} m/s`;
    mainWeather.textContent = `Main Weather: ${weatherCondition}`;
    locationElement.textContent = `location: ${cityArea}`;

   const weatherContainer = document.getElementById("weather-container");
    // Get *all* divs inside weather-container
    const childDivs = weatherContainer.querySelectorAll("div");
    childDivs.forEach(div => {
      div.style.marginBottom = "15px";
      div.style.fontSize = '1rem'
      div.style.fontWeight = 'bold'
    }); ///add a margin-botton when the data is displayed 
    
}

// what to be done

// check the text if it includes the word city name(newYork from the api)
// get the city name data from the api and convert to json file
// call back the function weather and get the properties eg: temp, humidity and others
// 

// what to be done in getcity function

/// convert the wordspoken into an array and loop through the array to get the samen value that is equal to the value in the city name 