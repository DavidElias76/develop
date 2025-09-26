
const triggers = document.querySelectorAll('a');
console.log(triggers);

const highLight = document.createElement('span');
highLight.classList.add('highlight');
document.body.append(highLight);

function highLightLink(){

    console.log(e);
    console.log(this); // return the anchor element

    const linksCoords = this.getBoundingClientRect(); // gets the width and height of the anchor element

    const coords = {
        width: linksCoords.width,
        height: linksCoords.height,
        top:  linksCoords.top + window.scrollY,
        left: linksCoords + window.scrollX
    } 

    highLight.width = `${coords.width}`
    highLight.height = `${coords.height}`
    highLight.style.transform = ` translate(${coords.left}px, ${coords.top}px)`

}

triggers.addEventListener('mouseenter', highLightLink);