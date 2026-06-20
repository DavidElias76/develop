
// get the relevant elements
const addItems = document.querySelector('.add-items')
const itemsList = document.querySelector('.plates')
const itemsArray = JSON.parse((localStorage.getItem("items"))) || [];
const deleteBtn = document.querySelector('.removeListItem');

// add event listener to the add items to perform a function

addItems.addEventListener('submit',(e) => {

    e.preventDefault();

    const text = addItems.querySelector('input').value;

    const item = {
        text,
        done: false
    }

    itemsArray.push(item);

    localStorage.setItem('items', JSON.stringify(itemsArray)); // add the item array to local storage

    createListElements(itemsArray, itemsList)
    
    addItems.reset(); // resets the form
    
    console.log(itemsArray);
})

// function to create list element

function createListElements(itemArray, itemList){

    itemList.innerHTML = itemArray.map((list, index) => {

        return `
            <li>
                <input type = "checkbox" data-index = ${index} id = "items${index}" ${list.done ? "checked" : ''}>
                <label for = "items${index}">${list.text}</label>
            </li>
        `
    }).join('');
}

createListElements(itemsArray, itemsList);


// function to change the done porperty to true and update the local storage

let selectedIndex = null;

function toggleDone(e){

    if(e.target.matches('input')) return; // skip this unless it is an input
    selectedIndex = e.target.dataset.index; // get the index of tthe specific dataset
    // items[index].done = true; or
    itemsArray[selectedIndex].done = !itemsArray[selectedIndex].done;

    localStorage.setItem('items', JSON.stringify(itemsArray))

    createListElements(itemsArray, itemsList);
    
    console.log(selectedIndex)
    console.log(e);
}

itemsList.addEventListener('click', toggleDone);

function deleteList(){
    
    if(selectedIndex === null){
        alert('Please select the list item to delete');
    }

    itemsArray.splice(selectedIndex, 1);

    localStorage.setItem('items', JSON.stringify(itemsArray))

    createListElements(itemsArray, itemsList);

    selectedIndex = null;
}

// add an event listener to the chnage the done property
deleteBtn.addEventListener('click', deleteList)