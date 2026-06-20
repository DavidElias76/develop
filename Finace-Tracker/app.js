// Select all sidebar links
const navLinks = document.querySelectorAll("aside nav a"); // nodelist of all anchor elements
console.log(navLinks)
// All sections inside the dashboard area
const sections = document.querySelectorAll('.main-content section');// nodelist of all sections in the document
console.log(sections)

const overviewLinkFirst = document.querySelector('.nav a') // get the first link element which has a class of active
console.log(overviewLinkFirst)

const transactionFormSection = document.getElementById('transaction-form');
const transactionSection = document.getElementsByName('transactions');

// when the document reloads
document.addEventListener('DOMContentLoaded', (e) => {

    e.preventDefault();

    sections.forEach(section => {
        if(section.id === 'transaction-form' && section.id === 'transactions'){
            section.classList.remove('show')
            section.classList.add('hide')
        }
    });

    overviewLinkFirst.classList.remove('active')
    overviewLinkFirst.classList.add('active')

})

navLinks.forEach(a => a.addEventListener('click', (e) => {

    e.preventDefault()

    const targetId = a.getAttribute('href').substring(1)
    console.log(targetId)

    const targetSections = document.getElementById(targetId)
    console.log(targetSections)

    // remove active classlist to all the links
    navLinks.forEach(link => link.classList.remove('active'))

    // hide all sections
    sections.forEach(section => {
        section.classList.remove('show')
        section.classList.add('hide')
    })

     // Special handling for main-content
    if(targetId === 'main-content') {
        sections.forEach(section => {
            if(section.id === 'transaction-form' || section.id === 'transactions') {
                section.classList.remove('show')
                section.classList.add('hide')
            }
        })
    }

    // display other section with the link having he same target id
    if(targetId === targetSections.id){
        targetSections.classList.remove('hide')
        targetSections.classList.add('hide')
    }

    a.classList.add('active')

}))