const navLinks = document.querySelectorAll('.nav__links li a') // get all the navlinks elements
console.log(navLinks)

const sections = document.querySelectorAll('section'); // get all the sections
console.log(sections)

const firstLink = document.querySelector('.nav__links li a') // the first link home
console.log(firstLink)

const workout = document.querySelector(".workout__images");
const workoutContent = Array.from(workout.children);

workoutContent.forEach((item) => {
  const duplicateNode = item.cloneNode(true);
  duplicateNode.setAttribute("aria-hidden", true);
  workout.appendChild(duplicateNode);
});

// scroll rveal animation
const scrollRevealOption = {
    distance: "50px",
    origin: "bottom",
    duration: 1000,
    delay: 200,          // wait before starting animation
    interval: 100,       // delay between revealing multiple items
    opacity: 0,          // start transparent
    reset: false,        // true = animate again if you scroll back
    easing: "ease-in-out", // smooth movement
};

// add a background color when the document loads and set the first link item background color
document.addEventListener('DOMContentLoaded', (e) => {
    e.preventDefault()
    
    // apply animation of the h1 element 
    ScrollReveal().reveal(".header__content h1", {
        ...scrollRevealOption,
        delay: 300,
    });

    
    ScrollReveal().reveal(".header__content .section__description", {
        ...scrollRevealOption,
        delay: 500,
    });

    ScrollReveal().reveal(".header__links", {
    ...scrollRevealOption,
        delay: 1000,
    });

    firstLink.classList.remove('colorLink')
    firstLink.classList.add('colorLink')

})

// change the color of the nav link when in specific section
window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop; // get the top of the current section
    const sectionHeight = section.clientHeight; // get the height of the currect section

    if (scrollY >= sectionTop - sectionHeight / 3) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("colorLink");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("colorLink");
    }
  });
});


navLinks.forEach(link => link.addEventListener('click', () => {

    const targetId = link.getAttribute('href').substring(1)

    const targetSection = document.getElementById(targetId)
    console.log(targetSection)

    targetSection.classList.remove('hide')
    targetSection.classList.add('show')

    targetId.classList.remove('colorLink')
    targetId.classList.add('colorLink')

}))


ScrollReveal().reveal(".workout__content .section__header", {
  ...scrollRevealOption,
});

ScrollReveal().reveal(".workout__content .section__description", {
  ...scrollRevealOption,
  delay: 500,
});

ScrollReveal().reveal(".story__image img", {
  ...scrollRevealOption,
  origin: "left",
});

ScrollReveal().reveal(".story__content .section__header", {
  ...scrollRevealOption,
  delay: 500,
});

ScrollReveal().reveal(".story__content .section__description", {
  ...scrollRevealOption,
  delay: 500,
  interval: 500,
});

ScrollReveal().reveal(".story__link", {
  ...scrollRevealOption,
  delay: 700,
});


ScrollReveal().reveal(".feature__grid li", {
  ...scrollRevealOption,
  interval: 500,
});


ScrollReveal().reveal(".download__image img", {
  ...scrollRevealOption,
  origin: 'left',
  delay: 300
});

ScrollReveal().reveal(".membership__content .section__header", {
  ...scrollRevealOption,
});

ScrollReveal().reveal(".membership__content .section__description", {
  ...scrollRevealOption,
  delay: 500,
});

ScrollReveal().reveal(".membership__btn", {
  ...scrollRevealOption,
  delay: 700,
});

ScrollReveal().reveal(".membership__image img", {
  ...scrollRevealOption,
  delay: 700,
  origin: 'left'
});


