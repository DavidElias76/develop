
// learning the locale storage and event delegation
// event delagation - a technique of adding a single event listener to the parent element instaed of adding a multiple event listeners to the child elements
// if one of the child element get clicked a function will occur 
// event delegation 
// add aen event listener to the parent element to to perform a function when one or many of the child elements of the parent element is clicked  

const addItems = document.querySelector('.add-items'); // form  element
const itemsList = document.querySelector('.plates'); // ul list items

// try by getting the items array in local storage and if it doesnot exist  declare an empty array  
const items = JSON.parse(localStorage.getItem('items')) || []; // array of objects to store items(name and status property)

addItems.addEventListener('submit', (e) => {
    
    e.preventDefault(); // prevent default submission
    const text = (addItems.querySelector('[name = "item"]')).value; // get value of the item input
    const item = {
        text,
        done:  false
    }
    items.push(item); // add it to an array 

    populateList(items, itemsList); // pass the array items and the html element as arguments
    
    // add the item in local storage

    localStorage.setItem('items', JSON.stringify(items)); // add te array in local storage with items as the key    

    addItems.reset(); // clears the input element

    console.log(item);
})

function populateList(plates = [], plateList){

    plateList.innerHTML = plates.map((plate, index) => {
        return `
            <li>
                <input type = "checkbox" data-index =${index} id= "item${index}" ${plate.done ? "checked" : ''}>
                <label for = "item${index}">${plate.text}</label>
            </li>
        `;
    }).join('');
}

populateList(items, itemsList);

let selectedIndex = null; // Track the selected item's index

function toggleDone(e){

    if(!e.target.matches('input')) return; // skip this unless it is an input

    const el = e.target;
    const index = el.dataset.index; // get the index of tthe specific dataset
    items[index].done = !items[index].done;

    localStorage.setItem('items', JSON.stringify(items))

    populateList(items, itemsList);

    console.log(e.target.dataset);
    console.log(e);    
}

itemsList.addEventListener('click', toggleDone);  // addes an event delagation


//OPTION 1:  Delete selected items

// const deleteBtn = addItems.querySelector('.removeListItem')

// function deleteElement() {
//   // Filter out items where "done" is true
//   const remainingItems = items.filter(item => !item.done);

//   // Update the array and localStorage
//   items.length = 0; // clear the current array
//   items.push(...remainingItems); // add back the remaining ones

//   localStorage.setItem('items', JSON.stringify(items));
//   populateList(items, itemsList);

// }
// deleteBtn.addEventListener('click', deleteElement);


// OPTION 2;  DELETE ITEMS 

const deleteBtn = addItems.querySelector('.removeListItem');

function deleteElement(index) {
  // Remove the item at the given index
  items.splice(index, 1);

  // Update localStorage
  localStorage.setItem('items', JSON.stringify(items));

  // Re-render the updated list
  populateList(items, itemsList);
}


deleteBtn.addEventListener('click', (e) => {

    if (e.target.matches('.removeListItem')) {
        const index = e.target.dataset.index; // get the index
        deleteElement(index);
    }
})


