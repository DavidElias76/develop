const endpoint = 'https://gist.githubusercontent.com/Miserlou/c5cd8364bf9b2420bb29/raw/2bf258763cdddd704f8ffd3ea9a3e81d25e2c6f6/cities.json';

const cities = [];

const searchInput = document.querySelector('.search')
const suggestions = document.querySelector('.suggestions')

fetch(endpoint)
    .then(blob => blob.json())
    .then(data => cities.push(...data)); // spread the data into the array

// function to find the word that match

function findMatches(wordToMatch, cities){
    return cities.filter(place => {
        const regex =  new RegExp(wordToMatch,  'gi'); // g  for the global and the i for the case sensitive
        return place.city.match(regex) || place.state.match(regex) // check if the city name and the state macthes the regex pattern
    })
}

// get the city name and the state and also the population
function displayMatches(){
    const matchArray = findMatches(searchInput.value, cities)
    const html = matchArray.map(place => {
    const regex= new RegExp(this.value, 'gi')
    const cityName = place.city.replace(regex, `<span class="hl">${this.value}</span>`)
    const stateName = place.state.replace(regex, `<span class="hl">${this.value}</span>`);
        return `
        <li>
            <span class = 'name'>${cityName}, ${stateName}</span>
            <span class = 'name'>${numberWithCommas(place.population)}</span>
        </li>
        `
    }).join(''); // join the elements
    
    suggestions.innerHTML = html;
}

// function to seperate the population

function numberWithCommas(x) {
  return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

searchInput.addEventListener('change', displayMatches); // change event to check te user input
searchInput.addEventListener('keyup', displayMatches);
