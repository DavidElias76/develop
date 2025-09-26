
const endpoint = 'https://gist.githubusercontent.com/Miserlou/c5cd8364bf9b2420bb29/raw/2bf258763cdddd704f8ffd3ea9a3e81d25e2c6f6/cities.json';

const cities = [];

fetch(endpoint)
  .then(response => response.json())
  .then(data => {
    cities.push(...data); // spread the data into the array
    console.log(cities);  // Now it's filled with data
})

function findMatches(wordToMatch, cities){
    return cities.filter(place => {
        // here we need to figure out if the city or state matches what was searched
        const regex =  new RegExp(wordToMatch, 'gi'); // g for global, i for case insensitive
        return place.city.match(regex) || place.state.match(regex); // checks if the city or state matches the regex
    })
}

function displayMatches(){
    const matchArray = findMatches(this.value, cities);
    const html = matchArray.map(place =>{
        const regex = new RegExp(this.value, 'gi');
        const cityName = place.city.replace(regex, `<span class="hl">${this.value}</span>`);
        const stateName = place.state.replace(regex, `<span class="hl">${this.value}</span>`);
        return  `
        <li>
            <span class="name">${cityName}, ${stateName}</span>
            <span class="population">${numberWithCommas(place.population)}</span>
        </li>`
    }).join('')
    console.log(matchArray);
    suggestion.innerHTML = html; // join the array into a string
}

// function to seperate the population 
function numberWithCommas(x) {
  return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

const searchInput = document.querySelector('.search');
const suggestion = document.querySelector('.suggestions');

searchInput.addEventListener('change', displayMatches); // change event for when the input loses focus
searchInput.addEventListener('keyup', displayMatches); // keyup event for when the user types



// const [[{city: name,  state: newSate,  population: pop, latitude: lat, longitude: lon}]] = cities[[0]];
// console.log(name, newSate, pop, lat, lon);