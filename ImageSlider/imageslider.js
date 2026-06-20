const section = document.querySelector('.section')
const toggleSpan = document.querySelector('.toggle')

toggleSpan.addEventListener('click', () => {
    section.classList.toggle('active') // adds and removes element when clicked twice every time
})

const navigation = document.querySelectorAll('.navigation li')

navigation.forEach(navLink => navLink.addEventListener('click', () => {
    navLink.classList.remove('active')
    navLink.classList.add('active')
}))

console.log(navigation)