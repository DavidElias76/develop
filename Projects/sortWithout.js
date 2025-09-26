
const bands = [
  'The Plot in You', 'The Devil Wears Prada', 'Pierce the Veil', 'Norma Jean',
  'The Bled', 'Say Anything', 'The Midway State', 'We Came as Romans',
  'Counterparts', 'Oh, Sleeper', 'A Skylit Drive', 'Anywhere But Here', 'An Old Dog'
];

const listElement = document.getElementById('bands');

// Function to strip "A ", "An ", or "The " from the start of a band name
function strip(bandName) {

  return bandName.replace(/^(a |an |the )/i, '').trim();
}

// Sort bands ignoring articles
const sortedBands = bands.sort((a, b) => {

  return strip(a).localeCompare(strip(b)); // call the strip  function here

});

// Render the sorted list
listElement.innerHTML = sortedBands

  .map(band => {
    return `
    <li>${band}</li>
    `})

  .join('');