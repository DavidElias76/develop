
  const msg = new SpeechSynthesisUtterance();
   // what is the person is going to say
  let voices = [];
  const voicesDropdown = document.querySelector('[name="voice"]'); //  dropdown list of voices
  const options = document.querySelectorAll('[type="range"], [name="text"]'); // options
  const speakButton = document.querySelector('#speak'); // speak button
  const stopButton = document.querySelector('#stop'); // stop buttons

  // speechSynthesis - controls the speech and the different voices in the browser 
  // SpeechSynthesisUtterance - holds the details of what to speak

  // text to voice

  msg.text = document.querySelector('[name="text"]'); // acess the text property and assginthe input value

  console.log(msg);

  function populateVoices(){

    voices = this.getVoices(); // get the voices from the speechSynthesis and put them in an array
    console.log(voices); // log the 4 voices in the browser engine

    // check if the voices have the english version
    const voiceOptions = voices
                  .filter(voice => voice.lang.includes('en'))
                  .map(voice =>
                  `<option value = "${voice.name}">${voice.name} (${voice.lang})</option> `).join('');
                  toggle();

       voicesDropdown.innerHTML = voiceOptions; // add the voices in the 
  }

  function setVoice(){
    msg.voice = voices.find(voice => voice.name === this.value); // find the voice.name === voice dropdown option selected

    console.log('chnage voice')
  } 
  
  function toggle(startOver = true){
    speechSynthesis.cancel(); //  stops it from speaking

    if(startOver){
      speechSynthesis.speak(msg) // restart everything
    }
  }
  
  function setOption(){
      console.log(this.name, this.value);
      msg[this.name] = this.value
      toggle();
    }

  speechSynthesis.addEventListener("voiceschanged", populateVoices);
  voicesDropdown.addEventListener('change', setVoice); // add an event listener to the voice dropdown menu
  options.forEach(option => option.addEventListener('change', setOption))
  speakButton.addEventListener("click", toggle);
  stopButton.addEventListener("click", toggle.bind(null, false));
  
  // different ways to 
  // stopButton.addEventListener("click", () => {
  //   toggle(false)
  // });
