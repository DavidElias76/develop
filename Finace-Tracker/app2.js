
    // Select all sidebar links
    const navLinks = document.querySelectorAll("aside> nav> ul> li> a");
    console.log(navLinks); // retusn a nodelists
    
    // All sections inside the dashboard area
    const sections = document.querySelectorAll('.main-content section');
    console.log(sections); // returns a nodelist of all sections

    const overviewLinkFirst = document.querySelector('.nav a');
    console.log(overviewLinkFirst); // returns all the 

    const transactionFormSection = document.getElementById('transaction-form');
    const transactionSection = document.getElementById('transactions');

    // Hide transaction form and transactions sections by default when the page loads 
    sections.forEach(section => {
        const sectionId = section.getAttribute('id');
        if (sectionId === 'transaction-form' || sectionId === 'transactions') {
            section.classList.remove('show');
            section.classList.add('hide');
        }
    });

    // Make overview active when the page reloads
    if (overviewLinkFirst) {
        overviewLinkFirst.classList.add('active');
    }

    // The separate overview link handler - it was causing conflicts!

    // Add event listener to all navigation links
    navLinks.forEach(a => a.addEventListener('click', (e) => {
        e.preventDefault();

        // Get the target ID from the link's href attribute
        const targetId = a.getAttribute('href').substring(1); // remove the # symbol from the id links
        const targetSection = document.getElementById(targetId); // get the section that have the specific id

        // Remove active class from all nav links
        navLinks.forEach(link => link.classList.remove('active')); // remove a classlist active to all links

        // Check if the clicked section is already visible (toggle behavior)
        if (targetSection && targetSection.classList.contains('show')) {
            targetSection.classList.remove('show');
            targetSection.classList.add('hide');
            return; // Exit early - don't proceed further
        }

        // Hide all sections first before display
        sections.forEach(section => {
            section.classList.remove('show');
            section.classList.add('hide');
        });

        // Special case: When 'main-content' is clicked
        if (targetId === 'main-content') {
            // Show main-content section
            targetSection.classList.remove('hide');
            targetSection.classList.add('show');
            
            // Keep transaction sections hidden
            if (transactionFormSection) {
                transactionFormSection.classList.remove('show');
                transactionFormSection.classList.add('hide');
            }
            
            if (transactionSection) {
                transactionSection.classList.remove('show');
                transactionSection.classList.add('hide');
            }
            
            // Add active class to the overview link
            a.classList.add('active');
            return; // Exit early since we've handled everything
        }

        // Show the target section (for all other links)
        if (targetSection) {
            targetSection.classList.remove('hide');
            targetSection.classList.add('show');
            
            // Add active class to the clicked link
            a.classList.add('active');
        }
    }));

    export {transactionFormSection, navLinks, transactionSection}


    // // const selectOptionsTypeValue = selectOptionsType.forEach(option => option.value)
    
    // // not completed
    // const addButton = document.querySelector('.addTransaction')
    // console.log(addButton)
    
    // addButton.addEventListener('click', (e) => {
        
    //     e.preventDefault(); // prevent default submission

    //     // get the vaue of transaction form section
    //     const description = document.getElementById('desc').value
    //     const amountAdded = document.getElementById('amount').value;
    //     // nodelists
    //     const selectOptionsType = document.querySelectorAll('select[id="type"]') // get the two option that is incone and expenses 
    //     console.log(selectOptionsType.value);
    //     const selectOptionsCategory = document.querySelectorAll('select[id="category"] option'); // get the option that are 3 options
    //     console.log(selectOptionsCategory);
    
    //     const dateValue = document.getElementById('date').value;

    //     // if(description && amountAdded === ''){
    //     //     alert('The description and the amount should not be empty')
    //     // }
        
    //     let currentTypeValue = "" // store the selected option of the type

    //     let currentCategoryValue = ""; // store the selected value of he category

    //     // store the value of the type 
    //     selectOptionsType.forEach(option => option.addEventListener('change', () => {

    //         if(option.value === ''){
    //             alert('Select the option with value')
    //         }else{
    //             currentTypeValue = option.value
    //             console.log("Current type value:", option.value)
    //         }
    //     }))

    //     // store the value of the category
    //     selectOptionsCategory.forEach(option => option.addEventListener('change', () => {

    //         if(option.value === ''){
    //             alert('select a category with value')
    //         }else{
    //             currentCategoryValue = option.value
    //             console.log( "Current category value:", option.value)
    //         }
    //     }))
       
    //     // build an object that will be stored in localstorage
    //     const transaction = {
    //         description,
    //         amountAdded,
    //         currentTypeValue,
    //         currentCategoryValue,
    //         dateValue
    //     }

    //     console.log(transaction)

    // })

    