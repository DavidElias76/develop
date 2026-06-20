
// first take the index.html and run it to a server
// npm install and npm start to start the server
// allow microphone accees to the browser

window.SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

const recognition = new SpeechRecognition();
recognition.interimResults = true;

let p = document.createElement('p')
const words = document.querySelector('.words')

words.appendChild(p); // add the paragrapgh the word div element

recognition.addEventListener('result', (e) =>  {
    console.log(e); // when you speak to the microphone the speech event will be logged to the console(speechRecognitionEvent)

    const transcript =  Array.from(e.results)// convert the event to an array  
                        .map(result => result[0]) // accesss the first index of the array 
                        .map(result => result.transcript) // get the text that you are speaking inside te speech recognition event
                        .join('');

        console.log(transcript);

    p.textContent = transcript; // add the text in the paragraph element

    // if there is a break access the final property and check if true or false 

    if(e.result[0].isFinal){
        p = document.createElement('p');
        words.appendChild(p);

    }
})

recognition.start(); // start the speech 

recognition.addEventListener('end', recognition.start); // after the break the event listener result will start up again



