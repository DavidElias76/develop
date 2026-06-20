// import form section
import { transactionFormSection, navLinks, transactionSection } from "./app2.js";

// load transactions from localStorage or empty array
let transactionsArray = JSON.parse(localStorage.getItem('transactions')) || [];

const listItems = document.getElementById('transaction-list') // get the ul elements in the list

// get form elements
const selectType = document.getElementById('type');
const selectCategory = document.getElementById('category');
const description = document.getElementById('desc');
const amountAdded = document.getElementById('amount');
const addTransaction = document.getElementById('addTransaction');
const dateValue = document.getElementById('date');

// account summary
const totalBalanace = document.getElementById('total-balance')
const totalIncome = document.getElementById('total-income')
const totalExpenses = document.getElementById('total-expenses')

let descriptionText = "";
let amountAddedText = "";
let selectTypeValue = "";
let selectTypeText = "";
let selectCategoryValue = "";
let selectCategoryText = "";
let dateText = "";

// input listeners
description.addEventListener('input', () => {
    descriptionText = description.value;
});

amountAdded.addEventListener('input', () => {
    amountAddedText = amountAdded.value;
});

dateValue.addEventListener('input', () => {
    dateText = dateValue.value;
});

// select type change
selectType.addEventListener('change', (e) => {
    selectTypeValue = e.target.value;
    selectTypeText = e.target.options[e.target.selectedIndex].text;

    console.log('Type Value:', selectTypeValue);
    console.log('Type Text:', selectTypeText);
});

// select category change
selectCategory.addEventListener('change', (e) => {
    selectCategoryValue = e.target.value;
    selectCategoryText = e.target.options[e.target.selectedIndex].text;

    console.log('Category Value:', selectCategoryValue);
    console.log('Category Text:', selectCategoryText);
});


// handle add transaction button click
addTransaction.addEventListener('click', (e) => addTransactionFunction(e));

function addTransactionFunction(e){
    
    e.preventDefault();
    
    // Validation: ensure all fields are filled
    if (!descriptionText || !amountAddedText || !selectTypeText || !selectCategoryText || !dateText) {
        alert('Please fill in all fields');
        return;
    }
    
    // construct a object of transaction
    const transaction = {
        description: descriptionText,
        amount: parseFloat(amountAddedText), // Convert to number
        type: selectTypeText,
        category: selectCategoryText,
        date: dateText
    };
    
    transactionsArray.push(transaction); // push the transaction object in an array
    console.log(transactionsArray);
    
    // save to localStorage
    localStorage.setItem('transactions', JSON.stringify(transactionsArray)); // add it to local storage
    
    reset(); // call the reset function
    
    displayList(transactionsArray) // pass the task array as an argument to display the list
    
    // Recalculate totals
    calculateIncomes(transactionsArray) // pass the transaction array as its arguments
    calculateExpenses(transactionsArray) // pass the transaction array as its arguments
    calculateBalance(transactionsArray) // pass the transaction array as its arguments
    
    // call the generateMonthlyTrends here: 
    updateTrendAnalysis()

    
    navLinks.forEach(a => {
        const targetId = a.getAttribute('href').substring(1) // get the href attribute and remove the # symbol
    
        if(transactionFormSection.classList.contains('show')){
            transactionFormSection.classList.remove('show')
            transactionFormSection.classList.add('hide')
            transactionSection.classList.add('show')
        }
        a.classList.remove('active') // remove the class of active to all elements
    
        if(transactionSection.id === targetId){
            a.classList.add('active')
        }
        // a.classList.add('active')
        
    })
}


// filter transaction array, find incomes object and get the total incomes
function calculateIncomes(arrayPassed) {
    // filter all transactions with type 'income'
    const filteredIncome = arrayPassed.filter(item => item['type'].toLowerCase() === 'income');
    console.log("The filtered income", filteredIncome);
    // reduce must start with an initial value (0)
    const getTotalIncome = filteredIncome.reduce((total, item) => total + item.amount, 0);

    console.log("Total Income:", getTotalIncome);

    const totalIncome = document.getElementById('total-income')

    // display total income
    totalIncome.textContent = getTotalIncome.toFixed(2);
    
    return getTotalIncome; // FIXED: Return the value for balance calculation
}

// filter transaction array, find expenses object and get the total expenses
function calculateExpenses(arrayPassed){
    // filter all transactions with the type 'expense'
    const filteredExpenses = arrayPassed.filter(item =>  item['type'].toLowerCase() === 'expense');
    console.log("The filtered expenses", filteredExpenses);
    // reduce to sum all expenses
    const getTotalExpenses = filteredExpenses.reduce((total, item) => total + item.amount, 0);
    console.log("Total Expenses:", getTotalExpenses);

    const totalExpenses = document.getElementById('total-expenses')

    // display expense
    totalExpenses.textContent = getTotalExpenses.toFixed(2);
    
    return getTotalExpenses; // Return the value for balance calculation
}

// calculate the difference btw incomes and expenses 
function calculateBalance(arrayPassed) {
    const income = calculateIncomes(arrayPassed);
    const expenses = calculateExpenses(arrayPassed);
    const balance = income - expenses;
    
    totalBalanace.textContent = balance.toFixed(2);
}

// reset the input and select elements
function reset() {
    // reset form fields - use .value not .textContent
    description.value = '';
    amountAdded.value = '';
    selectType.value = '';
    selectCategory.value = '';
    dateValue.value = '';
    
    // reset variables
    descriptionText = '';
    amountAddedText = '';
    selectTypeValue = '';
    selectTypeText = '';
    selectCategoryValue = '';
    selectCategoryText = '';
    dateText = '';
}  

// display the list of transacto 
function displayList(listArray) {
  // clear and rebuild the entire list  
  listItems.innerHTML = listArray.map((list, index) => {
    return `  
      <li class="item" data-index="${index}">Description: ${list.description} - Amount: ${list.amount} - Type: ${list.type} - Category: ${list.category} - Date: ${list.date}
      <button class="delete-btn" data-index="${index}">Delete</button></li>
    `;  
}).join('');      

}  

displayList(transactionsArray); // call the function outside the event listener to maintain the elements created from the array to be shown
// FIXED: Added initial calculations when page loads
calculateIncomes(transactionsArray);
calculateExpenses(transactionsArray);
calculateBalance(transactionsArray);

// FIXED: Removed the querySelector that was looking for a button that doesn't exist yet
// const deleteItem = listItems.querySelector('#delete-btn')

// FIXED: Used event delegation to handle delete button clicks
listItems.addEventListener('click', (e) => {
    // Handle item selection
    if(e.target.matches('.item')) {
        selectItem(e);
    }
    
    // Handle delete button clicks
    if(e.target.classList.contains('delete-btn')) {
        const index = e.target.dataset.index;
        deleteTransaction(index);
    }
});

let selectedList = null; // to store the selected index

function selectItem(e){
    
    if(!e.target.matches('.item')) return; // get the index that matches a class item and return if it doesn't
    
    // FIXED: Remove previous selection styling
    document.querySelectorAll('.item').forEach(item => {
        item.style.backgroundColor = '';
    });
    
    selectedList = e.target.dataset.index; // assign the index to the variable
    
    e.target.style.backgroundColor = "lightgreen"; // change the background color to green when selected
}    

// FIXED: Renamed and improved delete function
function deleteTransaction(index) {
    transactionsArray.splice(index, 1); // remove the element from the array
    
    localStorage.setItem('transactions', JSON.stringify(transactionsArray)) // update the local storage
    
    displayList(transactionsArray) // FIXED: Pass the array as argument
    
    // FIXED: Recalculate totals after deletion
    calculateIncomes(transactionsArray);
    calculateExpenses(transactionsArray);
    calculateBalance(transactionsArray);
    
    // Reset selected index
    selectedList = null;
}

// FIXED: Removed the old event listener that was causing errors
// deleteItem.addEventListener('click', deleteSelectedItem)


// filter items in the view transactions
const filterCategory = document.getElementById('filter-category')
let selectedValue = null;

filterCategory.addEventListener('change', () => {
    selectedValue = filterCategory.value;
    filterItems();
})    

function filterItems(){

    if(selectedValue === 'all'){
        displayList(transactionsArray); // to display all items in the list
    }else{
        const filteredTransactions = transactionsArray.filter(item => {
            // Normalize both values for comparison
            const itemCategory = item.category.toLowerCase()
            const selectedCategory = selectedValue.toLowerCase();

            return itemCategory === selectedCategory
        })    

        // Display the filtered results
        displayList(filteredTransactions);
    }    
}    

const seearchTransaction = document.getElementById('search-transactions')
let searchItem = null

seearchTransaction.addEventListener('input', () => {
    searchItem = seearchTransaction.value;
    console.log(seearchTransaction.value)
    searchList()
})    

function searchList(){
    
    if(searchItem === ""){
        displayList(transactionsArray)
    }else{
        const filteredSearchItems = transactionsArray.filter(item => {
            const typeValue = item.type.toLowerCase()
            const categoryValue = item.category.toLowerCase()
            const descriptionValue = item.description.toLowerCase() // FIXED: Added description search
            const searchAmount = item.amount.toString(); // FIXED: Convert to string for partial matching
            const searchType = searchItem.toLowerCase()
            
            return typeValue.includes(searchType) ||
            categoryValue.includes(searchType) ||
            descriptionValue.includes(searchType) || // FIXED: Added description search
            searchAmount.includes(searchType) // FIXED: Changed to includes() for partial matching
        })           
        
        displayList(filteredSearchItems);
    }    
}    

 export{transactionsArray}

// Budget insights section 

// Income vs Expenses Trend Chart
// Add this to your existing code

// Function to generate monthly trend data

function generateMonthlyTrends(transactionsArray) {
    // Group transactions by month
    const monthlyData = {}; 
    
    transactionsArray.forEach(transaction => {
        // Extract year-month from date (format: YYYY-MM)
        const month = transaction.date.substring(0, 7); // get the month and the year eg.'2025-10'
        // check if the month object is present in the array
        if (!monthlyData[month]) {
            //construct an object that will be stored in the monthly data array
            monthlyData[month] = {
                month: month,
                income: 0,
                expenses: 0,
                savings: 0,
                savingsRate: 0
            };
        }
        
        // Add to income or expenses based on type
        if (transaction.type.toLowerCase() === 'income') {
            monthlyData[month].income += transaction.amount; // get the amount an add it in month object oroperty income
        } else if (transaction.type.toLowerCase() === 'expense') {
            monthlyData[month].expenses -= transaction.amount; // get the amount an add it in month object oroperty income
        }
    });

    console.log("The monthly data is:", monthlyData) //  this is okay 
    
    // Convert to array using the object.values() method which becomes the object and sort the array by month
    const sortedData = Object.values(monthlyData).sort((a, b) => {
        return a.month.localeCompare(b.month);
    });
    
    console.log("The sorted array is: ",sortedData)
    
    // Calculate savings for each month
    sortedData.forEach(data => {
        data.savings = data.income - data.expenses; // the balanace when income and expeses is subtracted
        data.savingsRate = data.income > 0 ? ((data.savings / data.income) * 100).toFixed(1) : 0;
    });
    
    return sortedData; // return an array of objects the sorted data with income, expenses, month, savings, savingRate properties 
}

// Function to format month for display (YYYY-MM to "2025-10")
function formatMonth(monthString) {

    console.log(monthString) //  the value is a string
    const year = monthString.slice(0, 4) // get the year from the string
    const month = monthString.slice(5, 7) // get the month from the string
   
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 
                        'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

   return `${monthNames[parseInt(month) - 1]} ${year}`; // minus 1 since javascript counts the month starting from 0 -11 so its oct - 1 = sept.
    // so the value returned is a string
}

// Function to create the chart
function createIncomeExpenseChart(transactionsArray) {
    
    const monthlyDataSorted = generateMonthlyTrends(transactionsArray); // pass the transaction array as it arguments and get the sorrtedArray of objects
    
    // Get canvas element
    const canvas = document.getElementById('income-expense-chart'); // get the canvas element
    if (!canvas) {
        console.error('Canvas element not found');
        return;
    }
    
    const ctx = canvas.getContext('2d'); // 2d drawing
    
    // Destroy existing chart if it exists
    if (window.incomeExpenseChart) {
        window.incomeExpenseChart.destroy(); // destroys any chat tha exist
    }

    // Prepare data for Chart.js
    const labels = monthlyDataSorted.map(data => formatMonth(data.month)); // get the month value of the sortedArray propeerty and pass as an argument eg "Jan 2025" and the returned value is an array
    const incomeData = monthlyDataSorted.map(data => data.income); // get the income from the monthDataSorted array of objects
    const expenseData = monthlyDataSorted.map(data => data.expenses); // get the expenses from the monthDataSorted array of objects
    const savingsData = monthlyDataSorted.map(data => data.savings); // get the savings from the monthDataSorted array of objects
        
        // Create chart
window.incomeExpenseChart = new Chart(ctx, { // creates a new chart on the canvas.
    type: 'line', // 'bar' graph
    data: {
        labels: labels, // represent the x-axis months (jan, feb, march)
        // define the actual data lines (Income, Expenses, Savings).
        datasets: [
            // income datasets
            {
                label: 'Income',
                data: incomeData,
                backgroundColor: 'rgba(16, 185, 129, 0.7)', // solid green
                borderColor: '#10b981',
                borderWidth: 1
            },
            // expenses datasets
            {
                label: 'Expenses',
                data: expenseData,
                backgroundColor: 'rgba(239, 68, 68, 0.7)', // solid red
                borderColor: '#ef4444',
                borderWidth: 1
            },
            // savings datasets
            {
                label: 'Savings',
                data: savingsData,
                backgroundColor: 'rgba(59, 130, 246, 0.7)', // solid blue
                borderColor: '#3b82f6',
                borderWidth: 1
            }
        ]
    },
    
    options: {
        // Responsive behavior
        responsive: true, // chart automatically resizes
        maintainAspectRatio: false, // allow the chart to fill the container
        // Legend & title
        plugins: {
            legend: {
                display: true, // Show the legend (colored boxes with labels)
                position: 'top', // place legend at the top of the chart
            },
                // title
            title: {
                display: true, // chart title
                text: 'Income vs Expenses Monthly Trend', // place the legend at the top of the chart
                font: {
                    size: 16, // font size
                    weight: 'bold' // font weight
                }
            },
            // You’re formatting tooltips to show money values:
            tooltip: {
                mode: 'index', // Show all datasets for the same x-axis position
                intersect: false,  // Don't require cursor to be directly on a bar
                callbacks: {
                    label: function(context) {
                        let label = context.dataset.label || '';         // Get "Income", "Expenses", or "Savings"
                        if (label) label += ': ';                        // add a colon seperator
                        label += '$' + context.parsed.y.toFixed(2);      // Format value as money (e.g., "$5000.00")
                        return label;                                    // Returns "Income: $5000.00"
                    }
                }
            }
        },
        // Axis formatting - The x-axis and the y-axis
        scales: {
            y: {
                beginAtZero: true, // Start y-axis at 0 (not at lowest data value)
                ticks: {
                    callback: function(value) {      // Format tick labels as "$5000" (no decimals)
                        return '$' + value.toFixed(0);
                    }
                },
                title: {
                    display: true,           // Show axis label
                    text: 'Amount ($)'       //  Y-axis label text
                }
            },
            x: {
                title: {
                    display: true,           // // Show axis label
                    text: 'Month'            // // X-axis label text
                },
                stacked: false // optional: set to true to stack bars
            }
        },
        // Interaction - Makes tooltips appear for the closest point along the x-axis, even if the mouse doesn’t touch the line directly.
        interaction: {
            mode: 'nearest',                 // Highlight the closest data point
            axis: 'x',                       // Only consider x-axis distance (vertical alignment)
            intersect: false                  // Activate even if cursor isn't directly on the element
        }
    }
});

}

// Function to display trend insights
function displayTrendInsights(transactionsArray) {
    const monthlyDataSorted = generateMonthlyTrends(transactionsArray); // get the sorted data array of objects

    if (monthlyDataSorted.length === 0) {
        document.getElementById('trend-insights').innerHTML = '<p>No data available yet. Add some transactions to see insights!</p>';
        return;
    }
    
    // Calculate overall metrics
    const totalIncome = monthlyDataSorted.reduce((sum, data) => sum + data.income, 0); // get the total income
    const totalExpenses = monthlyDataSorted.reduce((sum, data) => sum + data.expenses, 0); // get the total expenses
    const totalSavings = totalIncome - totalExpenses; // get the difference in savings
    const avgSavingsRate = totalIncome > 0 ? ((totalSavings / totalIncome) * 100).toFixed(1) : 0;
    
    // Count months where expenses exceed income
    const deficitMonths = monthlyDataSorted.filter(data => data.expenses > data.income).length; // find the months where expenses are greater than incomes
    const totalMonths = monthlyDataSorted.length;// get the total length of the array
    
    // Get latest month data
    const latestMonth = monthlyDataSorted[monthlyDataSorted.length - 1]; // get the latest month which returns an object of the latest month
    
    // Determine financial health status
    let healthStatus = '';
    let healthColor = '';


    if (avgSavingsRate >= 20) {
        healthStatus = 'Excellent';
        healthColor = '#10b981'; // green
    } else if (avgSavingsRate >= 10) {
        healthStatus = 'Good';
        healthColor = '#3b82f6'; // blue
    } else if (avgSavingsRate >= 0) {
        healthStatus = 'Fair';
        healthColor = '#f59e0b'; // orange
    } else {
        healthStatus = 'Needs Attention';
        healthColor = '#ef4444'; // red
    }
    
    // Build insights HTML
    const insightsHTML = `

        <div class="insights-container">
            <div class="insight-card">
                <h3>Overall Savings Rate</h3>
                <p class="big-number" style="color: ${healthColor}">${avgSavingsRate}%</p>
                <p class="status">Status: <strong style="color: ${healthColor}">${healthStatus}</strong></p>
            </div>
            
            <div class="insight-card">
                <h3>Spending Consistency</h3>
                <p class="big-number">${deficitMonths} / ${totalMonths}</p>
                <p class="status">Months with expenses exceeding income</p>
                ${deficitMonths > totalMonths / 2 ? 
                    '<p class="warning">⚠️ You\'re spending more than earning most months</p>' : 
                    '<p class="success">✓ Good spending control overall</p>'}
            </div>
            
            <div class="insight-card">
                <h3>Latest Month (${formatMonth(latestMonth.month)})</h3>
                <p>Income: <strong style="color: #10b981">$${latestMonth.income.toFixed(2)}</strong></p>
                <p>Expenses: <strong style="color: #ef4444">$${latestMonth.expenses.toFixed(2)}</strong></p>
                <p>Savings: <strong style="color: #3b82f6">$${latestMonth.savings.toFixed(2)}</strong></p>
                <p class="status">Savings Rate: ${latestMonth.savingsRate}%</p>
            </div>
            
            <div class="insight-card">
                <h3>Total Overview</h3>
                <p>Total Income: <strong>$${totalIncome.toFixed(2)}</strong></p>
                <p>Total Expenses: <strong>$${totalExpenses.toFixed(2)}</strong></p>
                <p>Net Savings: <strong style="color: ${totalSavings >= 0 ? '#10b981' : '#ef4444'}">$${totalSavings.toFixed(2)}</strong></p>
            </div>
        </div>
        
        <div class="recommendations">
            <h3>💡 Recommendations</h3>
            <ul>
                ${avgSavingsRate < 10 ? 
                    '<li>Try to increase your savings rate to at least 10-20% of your income</li>' : ''}
                ${deficitMonths > 0 ? 
                    '<li>Focus on reducing expenses in months where spending exceeds income</li>' : ''}
                ${latestMonth.savingsRate < 0 ? 
                    '<li>Your latest month shows negative savings. Review your recent expenses!</li>' : ''}
                ${avgSavingsRate >= 20 ? 
                    '<li>Great job! You\'re saving over 20% of your income. Keep it up!</li>' : ''}
            </ul>
        </div>
    `;
    
    document.getElementById('trend-insights').innerHTML = insightsHTML;
}

// Main function to update everything
function updateTrendAnalysis() {
    createIncomeExpenseChart(transactionsArray);
    displayTrendInsights(transactionsArray);
}

// Initialize on page load
updateTrendAnalysis();











































// do the date part
// const dateElement = document.getElementById('filter-date');
// let selectedDate = null;
// dateElement.addEventListener('input', () => {
//     selectedDate = filterDate.value    
//     filterDate()
// })

// function filterDate(){
//      const month = selectedDate.date.slice(1, 7)    
//      console.log(month)
//     // transactionsArray.filter(item => {
//     //     const month = item.date.splice(1, 7)    
//     //     console.log(month)
//     // })
// }