
const msg = new SpeechSynthesisUtterance(); // the object that holds the details of what to speak
let voices = [];
const voicesDropdown = document.querySelector('[name="voice"]'); //  dropdown list of voices
const options = document.querySelectorAll('[type="range"], [name="text"]'); // options
const speakButton = document.querySelector('#speak'); // speak button
const stopButton = document.querySelector('#stop'); // stop buttons


msg.text = document.querySelector('[name = "text"]').value; // acess the text property and assgin the text input value
// console.log(msg);

function populateVoices(){

    voices = this.getVoices(); // get the voices from the speechsynthesis that controls the voice
    const voiceOptions = voices.map(voice => `<option value = "${voice.name}">${voice.name} (${voice.lang})</option>`).join('');

    voicesDropdown.innerHTML = voiceOptions; // add voices to the select options dropdown menu
}

console.log("the voice is:"+ msg.voice)

// find the voice that has the same value as the option selected
function setVoice(){

    msg.voice= voices.find(voice => voice.name == this.voice);
    toggle();
}

function toggle(startOver = true){
    speechSynthesis.cancel();
    if(startOver){
        speechSynthesis.speak(msg)
    }
}

function setOption(){
    console.log(this.name, this.value);
    msg[this.name] = this.value;
    toggle();
}

options.forEach(option => option.addEventListener('change', setOption))
speakButton.addEventListener('click', toggle)
voicesDropdown.addEventListener('change', setVoice)
speechSynthesis.addEventListener('voiceschanged', populateVoices);
