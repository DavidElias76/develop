
// mouseenter - triggered when the mouse enter an element 
// mouseleave - triggered when the mouse leaves an element

const triggers = document.querySelectorAll('.cool > li'); // all the nodelist inform of a nodelists
const background = document.querySelector('.dropdownBackground') // the div eleent and the span element
const nav = document.querySelector('.top') // the entire navigation
console.log(background)
console.log(triggers)
console.log(nav)

function handleEnter(){
    this.classList.add('trigger-enter') // add the display block property

    setTimeout(() => {
        if(this.classList.contains('trigger-enter')){
            this.classList.add('trigger-enter-active') // add the opacity property
        }
        
    }, 150);

    background.classList.add('open') // the opacity to 1

    const dropdown = this.querySelector('.dropdown') // get the div element with the class of fropdown in the unordered list 
    const dropdownCoords = dropdown.getBoundingClientRect() // get the width, height, x, y, top, left, bottom, right, left properties
    const navCoords = nav.getBoundingClientRect();

    const coords = {
        width: dropdownCoords.width,
        height: dropdownCoords.height,
        top: dropdownCoords.top  - navCoords.top,
        left: dropdownCoords.left  - navCoords.left
    }

    background.style.setProperty('width', `${coords.width}px`);
    background.style.setProperty('height', `${coords.height}px`);
    background.style.setProperty('transform', `translate(${coords.left}px, ${coords.top}px)`);

}

function handleLeave(){

    this.classList.remove('trigger-enter', 'trigger-enter-active') // remove the classList of display and the opacity
    background.classList.remove('open')
    
}

triggers.forEach(trigger => trigger.addEventListener('mouseenter', handleEnter))
triggers.forEach(trigger => trigger.addEventListener('mouseleave', handleLeave))
