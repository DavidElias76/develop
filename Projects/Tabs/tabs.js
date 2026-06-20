
const navLinks = document.querySelectorAll('#nav li a')
console.log(navLinks)

const firstLink = document.querySelector('#nav li a') // ge the first link home
console.log(firstLink)

// when the document is loaded
document.addEventListener('DOMContentLoaded', (e) => {
    e.preventDefault()

    // display all sections
   sections.forEach(section => {
        section.classList.remove('hide')
        section.classList.add('show')

   })
//    add a classlist of home link
   firstLink.classList.remove('active')
   firstLink.classList.add('active')

})

navLinks.forEach(a => a.addEventListener('click', (e) => {
    e.preventDefault()

    const targetId = a.getAttribute('href').substring(1); // get the 
    console.log(targetId)

    const targetSection = document.getElementById(targetId); // get the id of section
    console.log(targetSection)

    // Remove active class from all nav links
    navLinks.forEach(link => link.classList.remove('active'));

    // hide all sections
    sections.forEach(section => {
        section.classList.remove('show')
        section.classList.add('hide')
    })

    // add a classlist on the section and the link that has the the same id 
    if(targetId === 'home' && targetSection.id === 'home'){
        sections.forEach(section => {
            section.classList.remove('hide')
            section.classList.add('show')

        })
    }
    // show the section that matches the target id 
    if(targetId === targetSection.id){
        targetSection.classList.remove('hide')
        targetSection.classList.add('show')
    }

    a.classList.add('active') // add the lik that is active
}))
const sections = document.querySelectorAll('#card-container article')
console.log(sections)

