
const triggers = document.querySelectorAll('a');
console.log(triggers);

const highLight = document.createElement('span'); // create a span element
highLight.classList.add('highlight'); // add a classlist of highlight to the span element
document.body.append(highLight); // add it to the body element

function highLightLink(){

    console.log('highlight'); 
    console.log(this) // will log the link (anchor element) that we are actually looking for

    const linksCoords= this.getBoundingClientRect(); // get the properties like width and height of the anchor element

    const coords = {
        width: linksCoords.width,
        height: linksCoords.height,
        top: linksCoords.top + window.scrollY,
        left: linksCoords.top + window.scrollX,
    }

    highLight.style.width = `${coords.width}`;
    highLight.style.height = `${coords.height}`;
    highLight.style.transform = `translate(${coords.left}px, ${coords.top}px)`
 
}

triggers.forEach(a => a.addEventListener('mouseenter', highLightLink));

// getBoundingClientRect(); - get the properties like top, right, botton, left

// created a span element and added some classlist to it
// go the widt and the height of the anchor element using the getboundingClientRect
// added the width and the height to the span element
// add a transform property to the span element by getting the top and left property from the link  