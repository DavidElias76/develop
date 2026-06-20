
// get the ul elements with the class of cool
const triggers = document.querySelectorAll('.cool > li');
console.log(triggers);
// get div and the span element that will display the dropdown menu
const background = document.querySelector('.dropdownBackground');
console.log(background);
// get the whole navigation
const nav = document.querySelector('.top');
console.log(nav);

// function handlenter
function handleEnter(){
    console.log('enter')
    this.classList.add('trigger-enter'); // add the display property block
    
    setTimeout(() => {
        if(this.classList.contains('trigger-enter')){
            this.classList.add('trigger-enter-active')// add the opacity property 
        }
    }, 150)

    background.classList.add('open')

    const dropdown = this.querySelector('.dropdown') // get the dropdown menu of each nav sice we are looping 
    const dropdownCoords = dropdown.getBoundingClientRect() // get the width, height, top, left, x, y, bottom of the dropdown menu
    const navCoords = nav.getBoundingClientRect(); // get the width, height, top, bottom, x, y, left, right, of the nav element

     const coords = {
        width: dropdownCoords.width,
        height: dropdownCoords.height,
        top: dropdownCoords.top  - navCoords.top,
        left: dropdownCoords.left  - navCoords.left
    }

    background.style.setProperty('width', `${coords.width}px`);
    background.style.setProperty('height', `${coords.height}px`);
    background.style.setProperty('transform', `translate(${coords.left}px, ${coords.top}px)`);

    console.log(navCoords)
    console.log(dropdownCoords)
}
// function handleLeave
function handleLeave(){
   this.classList.remove('trigger-enter', 'trigger-enter-active'); // set the display and the opacity property
    background.classList.remove('open');
    console.log('leave')
}

// add the mouseenter and the mouseleave in the ul/ navigation nodelist 
triggers.forEach(trigger => trigger.addEventListener('mouseenter', handleEnter))
triggers.forEach(trigger => trigger.addEventListener('mouseleave', handleLeave))

