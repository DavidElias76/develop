
// incomplete code need weather api to  work  (look at the weather2.js)

const buttonPressed = document.querySelector('.pressBtn');
const words = document.querySelector('.words')
let p = document.createElement('p')
words.appendChild(p);

window.SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

const recognition = new SpeechRecognition(); // create instance
recognition.interimResults = true;           // show partial results
recognition.lang = 'en-US';                  // optional: set language

// Function to handle speech result
function getSpeech(e) {

  const transcript = Array.from(e.results)
    .map(result => result[0])
    .map(result => result.transcript)
    .join('');

  console.log("Recognized speech:", transcript);

  p.textContent = transcript;
}

// Listen for speech results
recognition.addEventListener("result", getSpeech);

// Start recognition when button is pressed
buttonPressed.addEventListener('mousedown', () => {
  recognition.start();
  console.log("Speech recognition started...");
});

// Optional: stop when mouse is released
buttonPressed.addEventListener('mouseup', () => {
  recognition.stop();
  console.log("Speech recognition stopped.");
});
