
// import { transactionsArray } from './app3.js'
// console.log(transactionsArray)

import { transactionsArray } from "./app3";

function generateMonthlyTrends(transactionsArray){
    const monthlyData = {}

    transactionsArray.forEach(transaction => {
        const month = transaction.date.substring(0, 7) // 2025-10
        // create an object that will store the monthlyData
        if(!monthlyData[month]){
            monthlyData[month] = {
                month: month,
                income: 0,
                expenses: 0,
                savings: 0,
                savingRate: 0
            }
        }
        // get the income and expenses from the transaction array and 
        if(transaction.income.toLowerCase() === 'income'){
            monthlyData[month].income += transaction.amount
        }else if(transaction.expenses.toLowerCase() === 'expense'){
            monthlyData[month].expenses -= transaction.amount
        }
    });

    // convet the object into an object of arrays
    const sortedData = Object.values(monthlyData).sort((a, b) => {
        return a.month.localCompare(b.month)
    })
    // assing values to the saving and savingsRate property
    sortedData.forEach(data => {
        data.saving = data.income - data.expenses // calculate the savings
        data.savingRate = data.income > 0 ? ((data.savings / data.income) * 100).toFixed(1) : 0; // calculate the expenses
    })

    return sortedData; // sorted data array
    
}

// get the month and the date from the sortedData array
function formatMonth(formatString){

    const [year, month] = formatString.split('-') // convert the format string into an array and destruture the array

    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']; // find the month 

    return `${monthNames[parseInt(month) - 1]} ${year}`; // access the month from the monthNaes array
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
    const labels = monthlyDataSorted.map(data => formatMonth(data.month)); // get the month value of the sortedArray propeerty and pass as an argument eg "Jan 2025"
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
        // Axis formatting - 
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
                    text: 'month'            // // X-axis label text
                },
                stacked: false // optional: set to true to stack bars
            }
        },
        // Interaction - Makes tooltips appear for the closest point along the x-axis, even if the mouse doesn’t touch the line directly.
        interaction: {
            mode: 'nearest',                 // Highlight the closest data point
            axis: 'x',                       // Only consider x-axis distance (vertical alignment)
            intersect: false                 // Activate even if cursor isn't directly on the element
        }
    }
});

}

function displayTrendInsights(transactionsArray){

    const monthlyDataSorted  = generateMonthlyTrends(transactionsArray);

    if(monthlyDataSorted.length === 0){
        document.getElementById('trend-insights').innerHTML = '<p>No data available yet. Add some transactions to see insights!</p>';
        return;
    }

    // calculate total metrics
    const totalIncome = monthlyDataSorted.reduce((sum, data) => sum + data.income, 0);
    const totalExpenses = monthlyDataSorted.reduce((sum, data) => sum + data.expenses, 0);
    const savings = totalIncome - totalExpenses;
    const avgSavingsRate = totalIncome > 0 ? ((totalSavings / totalIncome) * 100).toFixed(1) : 0;

    // get the months where the expenses is greater than income
    const deficitMonths = monthlyDataSorted.filter(data => data.expenses > data.income).length;
    const totalMonth = monthlyDataSorted.length;

    // get the length which returns he length of he latest month
    const latestMonth = monthlyDataSorted[monthlyDataSorted.length - 1];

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
function updateTrendAnalysis(){
    createIncomeExpenseChart(transactionsArray);
    displayTrendInsights(transactionsArray);
}
// initialize on page load
updateTrendAnalysis()
