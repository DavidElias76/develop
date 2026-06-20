
// const checkBoxInput = document.querySelectorAll('input[type="checkbox"]');
// const checkboxArray = Array.from(checkBoxInput);

// Add an event listener to each checkbox
// checkboxArray.forEach((checkbox, index) => {

//   checkbox.addEventListener("change", () => {

//     if (checkbox.checked) {
//       console.log(`Selected checkbox index: ${index}`);
//     } else {
//       console.log(`Checkbox at index ${index} was unchecked`);
//     }

//   });
// });

// the correct code to use

const checkBoxes = document.querySelectorAll('.inbox input[type ="checkbox"]');
console.log(checkBoxes);

let lastChecked;// to check which checkbox is last checked

function handleCheck(e){
    // check if they had the shift key down and check if they are checking it
    let inBetween = false;
    if(e.shiftKey && this.checked){
        // go ahead and do what we please
        // loop over every single checkbox
        checkBoxes.forEach(checkbox => {

            console.log(checkbox)

            if(checkbox === this || checkbox === lastChecked){
                inBetween = !inBetween;
                console.log('Starting to check them inbetween')
            }

            if(inBetween){
                checkbox.checked = true;
            }
        })
    }
    lastChecked = this;
    // console.log(e);
}

checkBoxes.forEach(checkbox => {
    checkbox.addEventListener('click', handleCheck);
})
// select the checkbxo and hold the shift key to select all item from te first select to the last select 


