// working working well

//get the elements
const openDialogBtn = document.getElementById('add-task'); // button to open the dialog
const task = document.querySelector('.tasks');
const enterTaskDialog = document.querySelector('.enterTask'); // the dialog
const tasksArray = JSON.parse(localStorage.getItem('tasks')) || [];
const deleteTaskBtn = document.getElementById('deleteTask') //delet the task 
const addTaskBtn = document.querySelector('.addTask');
const enterValuesDialog = document.querySelector('.enterValues');
const closeBtn = document.querySelector('.close');


console.log(enterValuesDialog);

openDialogBtn.addEventListener("click", () => {

    if (enterTaskDialog.open) {
        enterTaskDialog.close(); // Hide the dialog
    } else {
        enterTaskDialog.showModal(); // Show the dialog
    }
});

// close the dialog

closeBtn.addEventListener('click', () => {
    enterTaskDialog.close();
})

addTaskBtn.addEventListener('click', () => {

    const nameTask = enterValuesDialog.querySelector('input[type = "text"]').value;
    console.log(nameTask);
    const dateTime = enterValuesDialog.querySelector('input[type = "datetime-local"]').value
    console.log(dateTime);


    const objTask = {
        nameTask,
        dateTime
    }

    enterTaskDialog.close();

    tasksArray.push(objTask); // push task into an array

    createElement(tasksArray, task)

    localStorage.setItem('tasks', JSON.stringify(tasksArray)); // set the task into local storage

    enterValuesDialog.value = '';

    console.log(tasksArray)
})

function createElement(tasksArray, task){

  task.innerHTML = tasksArray.map((objTask, index) => {

    const taskNameUpper = objTask.nameTask.charAt(0).toUpperCase() + objTask.nameTask.slice(1);

    // Convert the string to a Date object
    const date = new Date(objTask.dateTime);

    // Format to AM/PM and hide seconds
    const formattedTime = date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true // Forces AM/PM format
    });

    return ` <div class = "taskAdded" data-index = ${index}>
                <p class = "pText" data-index = ${index}>${taskNameUpper}</p>   
                <p class ="pText" data-index = ${index}>${formattedTime}</p>
            </div>` ;
  }).join('')

}

createElement(tasksArray, task); // call the function outside the event lsitener to maintain the eelemnts createdd from the array to be shown

// using the matches method() 

let selectedIndex = null; // store the selected index globally

// Select a task
task.addEventListener('click', (e) => selectElement(e));

function selectElement(e) {
    if (!e.target.matches('.taskAdded')) return;

    // Get the clicked task index
    selectedIndex = e.target.dataset.index;

    // Highlight the selected task
    e.target.style.backgroundColor = "green";

    console.log('Clicked task index:', selectedIndex);
}

// Delete the selected task
function deleteTask() {
    if (selectedIndex === null) {
        alert("Please select a task first to delete!");
        return;
    }

    // Remove the task at the selected index
    tasksArray.splice(selectedIndex, 1);

    // Update localStorage
    localStorage.setItem('tasks', JSON.stringify(tasksArray));

    // Re-render the list
    createElement(tasksArray, task);

    // Reset selected index
    selectedIndex = null;
}

deleteTaskBtn.addEventListener('click', deleteTask);


// using the closest method

// task.addEventListener('click', (e) => {
//     // Use closest to handle clicks on child elements inside .taskAdded
//     const taskDiv = e.target.closest('.taskAdded');
//     if (taskDiv && task.contains(taskDiv)) {
//         // Now taskDiv is the clicked .taskAdded element
//         const index = taskDiv.dataset.index;
//         console.log('Clicked task index:', index);
//         // You can add more logic here (e.g., select, highlight, etc.)
//     }
// });
