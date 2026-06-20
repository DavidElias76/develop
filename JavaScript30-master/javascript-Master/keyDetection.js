
// konami code
const pressedArray = [];
const secretCode= "wesbos"

window.addEventListener('keyup', (e) => {

    console.log(e.key);
    pressedArray.push(e.key);
    pressedArray.splice(-secretCode.length -1, pressedArray.length -  secretCode.length); // start counting from the last to first 

    if(pressedArray.join('').includes(secretCode)){
        console.log("DING DING!!");
    }
    console.log(pressedArray);
})    
