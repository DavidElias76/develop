
// comments
// The square brackets [attribute="value"] are a CSS selector syntax for matching elements with a specific attribute and value.

window.addEventListener('keydown', (e) => {
    const audio = document.querySelector(`audio[data-key="${e.keyCode}"]`);// selecting the element of a specifit attribute
    const  key = document.querySelector(`.key[data-key="${e.keyCode}"]`); // get the lement with the class key and attribute value
    console.log(audio);
    if(!audio){
        return; // stop the function from running 
    }
    audio.currentTime = 0; // rewind to the start
    // play the audio
    audio.play();

    key.classList.add('playing'); // add the class playing to the key element

    // console.log(e.key);
})

const keys = document.querySelectorAll(".key"); // returns a nodelist
keys.forEach(key => {
    key.addEventListener('transitionend', removeTransition)
})

// pick the transform property of the e event
function removeTransition(e) {
    console.log(e.propertyName);
    if (e.propertyName !== "transform") return; // skip if it's not a transform
    this.classList.remove('playing');
}

// alternative way of writing the code above

// window.addEventListener("keydown", (e) => {
//     const audio = document.querySelector(`audio[data-key ="${e.keyCode}"]`); // getting the audio element of a specific attribute and value

//     const key = document.querySelector(`.key[data-key="${e.keyCode}"]`); // getting the element with the class key and attribute value

//     if(!audio) return; // stop the function from running if there is no audio element

//     audio.currentTime = 0; // rewind to the start

//     audio.play();

//     key.classList.add('playing'); // add the class playing to the key element

//     // Remove 'playing' class when audio ends. delays the removal of the class when the audio has finished playing
//     // audio.onended = () => {
//     //     key.classList.remove('playing');
//     // };

//     console.log(audio);
//     console.log(key);
// })