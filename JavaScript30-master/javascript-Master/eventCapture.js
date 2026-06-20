
const divs = document.querySelectorAll('div'); // get all the 3 divs element
console.log(divs)

const button = document.querySelector('.button')

function logText(e){
    console.log(this.classList.value)
}

divs.forEach(div => div.addEventListener('click', logText, {
    capture: true // makes the event bubbling to go downwards instead of upwards
}) );


divs.forEach(div => div.addEventListener('click', logText, {

    capture: false, // makes the event bubbling to go upwards instead of downwards to the DOM elemnts
    once: true // listens for a event lsitener and runs only once and stops it from running again

}));

button.addEventListener('click', () => {
    console.log('click')
}, {once: true})

// the event listener only once and then stops an event listener from running agains