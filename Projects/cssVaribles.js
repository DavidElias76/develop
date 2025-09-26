
// const inputs= document.querySelectorAll('.controls input');

// inputs.forEach(input => {

//     input.addEventListener('change', handleUpdate); //  lsiten for a change event
// })

// inputs.forEach(input => {

//     input.addEventListener('mousemove', handleUpdate); // listen for a mousemove event when the mouse moves over the input
// })

// function handleUpdate(){

//     const suffix =  this.dataset.sizing || ''; // if there is no data-sizing attribute, set suffix to an empty string
//     document.documentElement.style.setProperty(`--${this.name}`, this.value + suffix); // set the css variable to the value of the input
//     console.log(this.name);
//     console.log(suffix);

// }
// console.log(inputs);// nodelists

const inputs = document.querySelectorAll('.controls input');

function handleUpdate(){
    const suffix = this.dataset.sizing || ''; //  acess the data sizing attribute and get the value which is (px)
    document.documentElement.style.setProperty(`--${this.name}`, this.value + suffix); // get the css variable(name) of each input to the value of the input
}

// styles the root variable in the css
inputs.forEach(input => input.addEventListener('change', handleUpdate)); // listen for a change event
inputs.forEach(input => input.addEventListener('mousemove', handleUpdate)); // listen for a mousemove event when the mouse moves over the input