
window.SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

const recognition = new SpeechRecognition(); //  instance of the speech recognition object
recognition.interimResults = true;

const words = document.querySelector('.words'); // get the div element
let p =  document.createElement('p'); // craete a new paragraph element
words.appendChild(p); // add the element in the div 

recognition.addEventListener('result', (e) =>  {

    const transcript = Array.from(e.results)
                        .map(result =>  result[0])
                        .map(result => result.transcript)
                        .join('')
    p.textContent = transcript

    if(e.results[0].isFinal){
        p = document.createElement('p')
        words.appendChild(p);
    }
    console.log(e.results)
})
 
