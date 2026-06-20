
const form = document.querySelector('.form'); // single form
const userName = document.getElementById('username'); // input element
const password = document.getElementById('Password'); // input element
const logInBtn = document.getElementById('submitButton');
const resetBtn = document.getElementById('cancelButton');

console.log(form);

//remove any spaces usig the trim method
let enteredUser = userName.value.trim();
let enteredPass = password.value.trim();

logInBtn.addEventListener('click', (e) => {
    e.preventDefault(); // stop form from refreshing the page

    if (enteredUser === 'techmaster' && Number(enteredPass) === 123456789) {
        alert("✅ You are logged in succesfully");
        window.location.href = "index.html"; // open index.html file 
    } 
    else if (enteredUser === "") {
        alert('Enter the correct Username'); // check if the username is empty
    } 
    else if (isNaN(enteredPass) || enteredPass === "") {
        alert('Enter the correct Password'); // check if the password is empty and not a number  
    } 
    else {
        alert("❌ Wrong Username and Password");
    }
});

resetBtn.addEventListener('click', (e) => {
    e.preventDefault(); // stop reload if it's a reset <button>
    userName.value = '';
    password.value = '';
});

// learn how to use imports and exports

// // just store fixed credentials or defaults
// export const name = 'techmaster';
// export const passwordValue = 123456789;
